import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/server';

/**
 * Daily automation (Vercel Cron, see vercel.json).
 * - Expires subscriptions past 30 days (plan -> free)
 * - Sends expiry reminders (3 days before) as in-app notifications
 * - Duplicate prevention via automation_runs primary key
 * Free daily credits reset automatically: usage is counted per calendar day.
 * Email (welcome/reminders) needs RESEND_API_KEY — reported if missing.
 */
export async function GET(req: NextRequest) {
  if (req.headers.get('authorization') !== `Bearer ${process.env.CRON_SECRET}`)
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const admin = createAdminClient();
  if (!admin) return NextResponse.json({ error: 'SUPABASE_SERVICE_ROLE_KEY missing' }, { status: 503 });
  const today = new Date().toISOString().slice(0, 10);
  const { error: dup } = await admin.from('automation_runs')
    .insert({ job: 'daily', run_date: today });
  if (dup) return NextResponse.json({ ok: true, skipped: 'already ran today' });

  const now = new Date().toISOString();
  const { data: expired } = await admin.from('profiles')
    .update({ plan: 'free', plan_expires_at: null })
    .neq('plan', 'free').lt('plan_expires_at', now).select('id');
  for (const p of expired ?? [])
    await admin.from('notifications').insert({ user_id: p.id,
      title: '⏰ Subscription expired', body: 'আপনার প্ল্যান শেষ হয়েছে। Renew করতে Pricing দেখুন।' });

  const in3 = new Date(Date.now() + 3 * 24 * 3600 * 1000).toISOString();
  const { data: soon } = await admin.from('profiles').select('id')
    .neq('plan', 'free').gte('plan_expires_at', now).lt('plan_expires_at', in3);
  for (const p of soon ?? [])
    await admin.from('notifications').insert({ user_id: p.id,
      title: '🔔 Subscription ending soon', body: '৩ দিনের মধ্যে আপনার প্ল্যান শেষ হবে।' });

  return NextResponse.json({ ok: true, expired: expired?.length ?? 0,
    reminders: soon?.length ?? 0,
    email: process.env.RESEND_API_KEY ? 'configured' : 'RESEND_API_KEY missing — in-app notifications only' });
}
