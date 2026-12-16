import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { PLANS } from '@/lib/plans';

/** User submits a bKash/Nagad payment claim. NO automatic success —
 *  an admin verifies manually before the plan is activated. */
export async function POST(req: NextRequest) {
  const supabase = await createClient();
  if (!supabase) return NextResponse.json({ error: 'Server is not configured yet.' }, { status: 503 });
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Please log in first.' }, { status: 401 });
  const { plan, method, senderNumber, trxId } = await req.json().catch(() => ({}));
  if (!['basic', 'pro', 'premium'].includes(plan) || !['bkash', 'nagad'].includes(method)
      || typeof senderNumber !== 'string' || !/^01[3-9]\d{8}$/.test(senderNumber)
      || typeof trxId !== 'string' || trxId.trim().length < 6)
    return NextResponse.json({ error: 'Invalid payment details.' }, { status: 400 });
  const { error } = await supabase.from('payment_requests').insert({
    user_id: user.id, plan, method, sender_number: senderNumber,
    trx_id: trxId.trim().toUpperCase(), amount_bdt: PLANS[plan as keyof typeof PLANS].priceBdt,
  });
  if (error) return NextResponse.json({ error: 'Could not submit. This TrxID may already be used.' }, { status: 409 });
  return NextResponse.json({ ok: true, message: 'Payment request submitted. Admin verification pending — plan activates after approval.' });
}
