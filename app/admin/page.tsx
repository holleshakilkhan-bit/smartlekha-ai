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
  const { data: requests }: { data: any[] | null } = await admin.from('payment_requests')
    .select('*').order('created_at', { ascending: false }).limit(50);
  return (
    <section className="py-10">
      <h1 className="text-3xl font-extrabold mb-6">🛡️ Admin Dashboard</h1>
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
