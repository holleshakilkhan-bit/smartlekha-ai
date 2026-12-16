import { redirect } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { PLANS, type PlanKey } from '@/lib/plans';

export const dynamic = 'force-dynamic';

export default async function Dashboard() {
  const supabase = await createClient();
  if (!supabase) return <p className="py-16 text-center">⚠️ Server is not configured yet (Supabase env vars missing).</p>;
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  const { data: profile } = await supabase.from('profiles').select('plan, plan_expires_at').eq('id', user.id).single();
  let plan: PlanKey = (profile?.plan as PlanKey) ?? 'free';
  if (plan !== 'free' && profile?.plan_expires_at && new Date(profile.plan_expires_at) < new Date()) plan = 'free';
  const since = plan === 'free' ? new Date(new Date().toDateString()).toISOString()
    : new Date(Date.now() - 30 * 24 * 3600 * 1000).toISOString();
  const { count } = await supabase.from('generations').select('*', { count: 'exact', head: true })
    .eq('user_id', user.id).gte('created_at', since);
  const { data: history } = await supabase.from('generations')
    .select('id, tool, input, output, created_at').eq('user_id', user.id)
    .order('created_at', { ascending: false }).limit(20);
  const remaining = Math.max(0, PLANS[plan].generations - (count ?? 0));
  const { data: payments } = await supabase.from('payment_requests')
    .select('id, plan, method, amount_bdt, trx_id, status, created_at')
    .eq('user_id', user.id).order('created_at', { ascending: false }).limit(10);
  return (
    <section className="py-10">
      <h1 className="text-3xl font-extrabold mb-6">📊 Dashboard ড্যাশবোর্ড</h1>
      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <div className="card p-5"><div className="text-sm text-slate-500">Plan</div><div className="text-2xl font-extrabold gradient-text">{PLANS[plan].name}</div>
          {profile?.plan_expires_at && plan !== 'free' && <div className="text-xs">Expires: {new Date(profile.plan_expires_at).toLocaleDateString()}</div>}</div>
        <div className="card p-5"><div className="text-sm text-slate-500">Used</div><div className="text-2xl font-extrabold">{count ?? 0} / {PLANS[plan].generations}</div></div>
        <div className="card p-5"><div className="text-sm text-slate-500">Remaining credits</div><div className="text-2xl font-extrabold">{remaining}</div>
          <Link href="/pricing" className="text-sm font-semibold text-emerald-500">Upgrade →</Link></div>
      </div>
      <h2 className="text-xl font-bold mb-3">💳 Payment Status পেমেন্টের অবস্থা</h2>
      {!payments?.length && <p className="text-slate-500 mb-6">কোনো পেমেন্ট অনুরোধ নেই।</p>}
      <div className="space-y-2 mb-8">
        {payments?.map(p => (
          <div key={p.id} className="card p-3 flex flex-wrap gap-2 text-sm">
            <b>{p.plan}</b><span>৳{p.amount_bdt}</span><span>{p.method}</span>
            <span>TrxID {p.trx_id}</span>
            <span className="ml-auto font-bold">{p.status === 'pending' ? '⏳ Pending যাচাই চলছে' : p.status === 'approved' ? '✅ Approved' : '❌ Rejected'}</span>
          </div>
        ))}
      </div>
      <h2 className="text-xl font-bold mb-3">🕘 Generation History</h2>
      {!history?.length && <p className="text-slate-500">এখনো কিছু তৈরি করেননি। <Link href="/#tools" className="text-emerald-500 font-semibold">টুল ব্যবহার করুন →</Link></p>}
      <div className="space-y-3">
        {history?.map(h => (
          <details key={h.id} className="card p-4">
            <summary className="cursor-pointer font-semibold">{h.tool} · <span className="text-slate-500 text-sm">{new Date(h.created_at).toLocaleString()}</span></summary>
            <p className="mt-2 text-sm text-slate-500">{h.input}</p>
            <pre className="whitespace-pre-wrap mt-2 text-sm">{h.output}</pre>
          </details>
        ))}
      </div>
    </section>
  );
}
