import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { TOOLS } from '@/lib/tools';
import { PLANS, type PlanKey } from '@/lib/plans';

// Simple in-memory rate limit (per user, per minute). For multi-instance
// deployments replace with Upstash Redis / Vercel KV.
const hits = new Map<string, number[]>();
function rateLimited(userId: string) {
  const now = Date.now();
  const list = (hits.get(userId) ?? []).filter(t => now - t < 60_000);
  list.push(now); hits.set(userId, list);
  return list.length > 10;
}

// Guest mode: limited free test generations without login.
// Server-enforced per IP per UTC day, plus an httpOnly cookie counter so
// switching networks in the same browser does not reset the allowance.
// Same multi-instance caveat as the rate limit above: move both to
// Upstash Redis / Vercel KV when scaling beyond one instance.
const GUEST_DAILY_LIMIT = 3;
const GUEST_MAX_INPUT = 1000;
const guestHits = new Map<string, { day: string; count: number }>();
function guestDay() { return new Date().toISOString().slice(0, 10); }
function clientIp(req: NextRequest) {
  const fwd = req.headers.get('x-forwarded-for');
  if (fwd) return fwd.split(',')[0].trim();
  return req.headers.get('x-real-ip')?.trim() || 'unknown';
}
function cookieGuestCount(req: NextRequest, day: string) {
  const [d, c] = (req.cookies.get('sl-guest')?.value ?? '').split(':');
  return d === day ? Math.max(0, parseInt(c, 10) || 0) : 0;
}

export async function POST(req: NextRequest) {
  const supabase = await createClient();
  // No session (or Supabase not configured) => guest mode, not a hard 401.
  let user: { id: string } | null = null;
  if (supabase) {
    const { data } = await supabase.auth.getUser();
    user = data.user;
  }
  const ip = clientIp(req);
  if (rateLimited(user ? user.id : `guest:${ip}`))
    return NextResponse.json({ error: 'Too many requests. Wait a minute.' }, { status: 429 });

  const { tool, input, lang } = await req.json().catch(() => ({}));
  const toolDef = TOOLS.find(t => t.key === tool);
  const maxInput = user ? 4000 : GUEST_MAX_INPUT;
  if (!toolDef || typeof input !== 'string' || !input.trim() || input.length > maxInput)
    return NextResponse.json(
      { error: user ? 'Invalid tool or input.' : `Invalid tool or input. Guest input is limited to ${GUEST_MAX_INPUT} characters; log in for longer input.` },
      { status: 400 },
    );

  // --- usage limits (server-side) ---
  let remainingAfter = 0;
  let guestRemaining: number | null = null;
  let guestKey = '';
  let guestToday = '';
  // Undo a guest reservation if generation fails, so errors cost no credit.
  const releaseGuest = () => {
    if (user || !guestKey) return;
    const cur = guestHits.get(guestKey);
    if (cur && cur.day === guestToday && cur.count > 0)
      guestHits.set(guestKey, { day: guestToday, count: cur.count - 1 });
  };

  if (user && supabase) {
    const { data: profile } = await supabase.from('profiles').select('plan, plan_expires_at').eq('id', user.id).single();
    let plan: PlanKey = (profile?.plan as PlanKey) ?? 'free';
    if (plan !== 'free' && profile?.plan_expires_at && new Date(profile.plan_expires_at) < new Date()) plan = 'free';
    const limit = PLANS[plan].generations;
    const since = plan === 'free'
      ? new Date(new Date().toDateString()).toISOString()              // today
      : new Date(Date.now() - 30 * 24 * 3600 * 1000).toISOString();  // last 30 days
    const { count } = await supabase.from('generations')
      .select('*', { count: 'exact', head: true }).eq('user_id', user.id).gte('created_at', since);
    if ((count ?? 0) >= limit)
      return NextResponse.json({ error: `Limit reached for ${PLANS[plan].name} plan (${limit}). Upgrade to continue.` }, { status: 403 });
    remainingAfter = Math.max(0, limit - (count ?? 0) - 1);
  } else {
    guestToday = guestDay();
    guestKey = `${guestToday}:${ip}`;
    for (const [k, v] of guestHits) if (v.day !== guestToday) guestHits.delete(k);
    const used = Math.max(guestHits.get(guestKey)?.count ?? 0, cookieGuestCount(req, guestToday));
    if (used >= GUEST_DAILY_LIMIT)
      return NextResponse.json(
        { error: `Guest limit reached (${GUEST_DAILY_LIMIT}/day). Please log in for more. গেস্ট লিমিট শেষ, আরও ব্যবহার করতে লগইন করুন।`, guest: true, remaining: 0 },
        { status: 403 },
      );
    // Reserve before calling Gemini so parallel requests cannot bypass it.
    guestHits.set(guestKey, { day: guestToday, count: used + 1 });
    guestRemaining = GUEST_DAILY_LIMIT - used - 1;
    remainingAfter = guestRemaining;
  }

  // --- Gemini (server-side only; key never reaches the browser) ---
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) { releaseGuest(); return NextResponse.json({ error: 'AI is not configured yet (GEMINI_API_KEY missing on server).' }, { status: 503 }); }
  const prompt = `${toolDef.system}\nLanguage: ${lang === 'en' ? 'English' : 'Bengali (বাংলা)'}.\n\nUser input:\n${input}`;
  // Try configured model first, then fallbacks with free-tier quota.
  // (gemini-2.0-flash has 0 quota for new keys -> 404; audit 2026-12-17)
  const models = [...new Set([process.env.GEMINI_MODEL, 'gemini-2.5-flash-lite', 'gemini-3.1-flash-lite'].filter(Boolean))];
  let res: Response | null = null;
  for (const model of models) {
    res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
    });
    if (res.ok) break;
    console.error('Gemini error', model, res.status, (await res.clone().text()).slice(0, 300));
    if (res.status !== 404 && res.status !== 429) break;
  }
  if (!res?.ok) { releaseGuest(); return NextResponse.json({ error: 'AI service error. Try again later.' }, { status: 502 }); }
  const data = await res.json();
  const output: string = data?.candidates?.[0]?.content?.parts?.map((p: any) => p.text).join('') ?? '';
  if (!output) { releaseGuest(); return NextResponse.json({ error: 'AI returned an empty response.' }, { status: 502 }); }

  if (!user) {
    // Guests are not stored in the DB (no user row to attach to).
    const out = NextResponse.json({ output, remaining: guestRemaining, guest: true, guestLimit: GUEST_DAILY_LIMIT });
    out.cookies.set('sl-guest', `${guestToday}:${GUEST_DAILY_LIMIT - (guestRemaining ?? 0)}`, {
      httpOnly: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24,
      secure: process.env.NODE_ENV === 'production',
    });
    return out;
  }

  await supabase!.from('generations').insert({ user_id: user.id, tool, input, output });
  return NextResponse.json({ output, remaining: remainingAfter });
}
