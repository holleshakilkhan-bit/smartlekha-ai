'use client';
import { useRouter } from 'next/navigation';
export default function AdminActions({ requestId }: { requestId: string }) {
  const router = useRouter();
  async function act(action: 'approve' | 'reject') {
    await fetch('/api/admin/verify-payment', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ requestId, action }),
    });
    router.refresh();
  }
  return (
    <span className="ml-auto flex gap-2">
      <button className="btn-primary !py-1.5" onClick={() => act('approve')}>✅ Approve</button>
      <button className="px-4 py-1.5 rounded-full border font-semibold" onClick={() => act('reject')}>Reject</button>
    </span>
  );
}
