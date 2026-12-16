import { createClient, createAdminClient, isAdminEmail } from '@/lib/supabase/server';
import AdminActions from '@/components/AdminActions';

export const dynamic = 'force-dynamic';

export default async function Admin() {
  const supabase = await createClient();
  if (!supabase) return <p className="py-16 text-center">⚠️ Server is not configured yet.</p>;
  const { data: { user } } = await supabase.auth.getUser();
  if (!user || !isAdminEmail(user.email))
    return <p className="py-16 text-center">🔒 Admin access required. (Set ADMIN_EMAILS on the server.)</p>;
  const admin = createAdminClient();
  if (!admin) return <p className="py-16 text-center">⚠️ SUPABASE_SERVICE_ROLE_KEY missing on server.</p>;
  const [{ count: totalUsers }, { data: subs }, { data: approved }, { count: totalGens }] = await Promise.all([
    admin.from('profiles').select('*', { count: 'exact', head: true }),
    admin.from('profiles').select('plan').neq('plan', 'free').gt('plan_expires_at', new Date().toISOString()),
    admin.from('payment_requests').select('amount_bdt').eq('status', 'approved'),
    admin.from('generations').select('*', { count: 'exact', head: true }),
  ]);
  const revenue = (approved ?? []).reduce((s: number, r: any) => s + r.amount_bdt, 0);
  const { data: requests }: { data: any[] | null } = await admin.from('payment_requests')
    .select('*').order('created_at', { ascending: false }).limit(50);
  return (
    <section className="py-10">
      <h1 className="text-3xl font-extrabold mb-6">🛡️ Admin Dashboard</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="card p-5"><div className="text-sm opacity-60">Total users</div><div className="text-3xl font-extrabold">{totalUsers ?? 0}</div></div>
        <div className="card p-5"><div className="text-sm opacity-60">Active subscribers</div><div className="text-3xl font-extrabold">{subs?.length ?? 0}</div></div>
        <div className="card p-5"><div className="text-sm opacity-60">Verified revenue</div><div className="text-3xl font-extrabold gradient-text">৳{revenue}</div></div>
        <div className="card p-5"><div className="text-sm opacity-60">AI generations</div><div className="text-3xl font-extrabold">{totalGens ?? 0}</div></div>
      </div>
      <div className="space-y-3">
        {requests?.map(r => (
          <div key={r.id} className="card p-4 flex flex-wrap items-center gap-3">
            <div>
              <b>{r.plan}</b> · ৳{r.amount_bdt} · {r.method} · {r.sender_number} · TrxID {r.trx_id}
              <div className="text-xs text-slate-500">{new Date(r.created_at).toLocaleString()} · status: <b>{r.status}</b></div>
            </div>
            {r.status === 'pending' && <AdminActions requestId={r.id} />}
          </div>
        ))}
        {!requests?.length && <p className="text-slate-500">No payment requests yet.</p>}
      </div>
    </section>
  );
}
