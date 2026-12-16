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

export async function POST(req: NextRequest) {
  const supabase = await createClient();
  if (!supabase) return NextResponse.json({ error: 'Server is not configured yet (Supabase env vars missing).' }, { status: 503 });
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Please log in first. আগে লগইন করুন।' }, { status: 401 });
  if (rateLimited(user.id)) return NextResponse.json({ error: 'Too many requests. Wait a minute.' }, { status: 429 });

  const { tool, input, lang } = await req.json().catch(() => ({}));
  const toolDef = TOOLS.find(t => t.key === tool);
  if (!toolDef || typeof input !== 'string' || !input.trim() || input.length > 4000)
    return NextResponse.json({ error: 'Invalid tool or input.' }, { status: 400 });

  // --- usage limits (server-side, from DB) ---
  const { data: profile } = await supabase.from('profiles').select('plan, plan_expires_at').eq('id', user.id).single();
  let plan: PlanKey = (profile?.plan as PlanKey) ?? 'free';
  if (plan !== 'free' && profile?.plan_expires_at && new Date(profile.plan_expires_at) < new Date()) plan = 'free';
  const limit = PLANS[plan].generations;
  const since = plan === 'free'
    ? new Date(new Date().toDateString()).toISOString()                       // today
    : new Date(Date.now() - 30 * 24 * 3600 * 1000).toISOString();             // last 30 days
  const { count } = await supabase.from('generations')
    .select('*', { count: 'exact', head: true }).eq('user_id', user.id).gte('created_at', since);
  if ((count ?? 0) >= limit)
    return NextResponse.json({ error: `Limit reached for ${PLANS[plan].name} plan (${limit}). Upgrade to continue.` }, { status: 403 });

  // --- Gemini (server-side only; key never reaches the browser) ---
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return NextResponse.json({ error: 'AI is not configured yet (GEMINI_API_KEY missing on server).' }, { status: 503 });
  const prompt = `${toolDef.system}\nLanguage: ${lang === 'en' ? 'English' : 'Bengali (বাংলা)'}.\n\nUser input:\n${input}`;
  // Try configured model first, then fallbacks with free-tier quota.
  // (gemini-2.0-flash has 0 quota for new keys -> 404; audit 2026-12-17)
  const models = [...new Set([process.env.GEMINI_MODEL, 'gemini-2.5-flash-lite', 'gemini-3.1-flash-lite'].filter(Boolean))] as string[];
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
  if (!res?.ok) return NextResponse.json({ error: 'AI service error. Try again later.' }, { status: 502 });
  const data = await res.json();
  const output: string = data?.candidates?.[0]?.content?.parts?.map((p: any) => p.text).join('') ?? '';
  if (!output) return NextResponse.json({ error: 'AI returned an empty response.' }, { status: 502 });

  await supabase.from('generations').insert({ user_id: user.id, tool, input, output });
  return NextResponse.json({ output, remaining: Math.max(0, limit - (count ?? 0) - 1) });
}
