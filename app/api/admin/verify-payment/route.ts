import { NextRequest, NextResponse } from 'next/server';
import { createClient, createAdminClient, isAdminEmail } from '@/lib/supabase/server';

/** Admin-only: approve/reject a manual bKash/Nagad payment request.
 *  Approval sets the plan with a 30-day expiry. */
export async function POST(req: NextRequest) {
  const supabase = await createClient();
  if (!supabase) return NextResponse.json({ error: 'Server is not configured yet.' }, { status: 503 });
  const { data: { user } } = await supabase.auth.getUser();
  if (!user || !isAdminEmail(user.email)) return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
  const admin = createAdminClient();
  if (!admin) return NextResponse.json({ error: 'SUPABASE_SERVICE_ROLE_KEY missing on server.' }, { status: 503 });
  const { requestId, action } = await req.json().catch(() => ({}));
  if (!requestId || !['approve', 'reject'].includes(action))
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  const { data: payment } = await admin.from('payment_requests').select('*').eq('id', requestId).single();
  if (!payment || payment.status !== 'pending') return NextResponse.json({ error: 'Request not found or already processed.' }, { status: 404 });
  if (action === 'approve') {
    const expires = new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString();
    await admin.from('profiles').update({ plan: payment.plan, plan_expires_at: expires }).eq('id', payment.user_id);
  }
  await admin.from('payment_requests').update({ status: action === 'approve' ? 'approved' : 'rejected' }).eq('id', requestId);
  return NextResponse.json({ ok: true });
}
