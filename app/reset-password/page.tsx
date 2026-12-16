'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export default function ResetPassword() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      setMsg('✅ পাসওয়ার্ড বদলানো হয়েছে।');
      setTimeout(() => router.push('/dashboard'), 1000);
    } catch (err) { setMsg(err instanceof Error ? err.message : 'Failed'); }
  }
  return (
    <form onSubmit={submit} className="card p-6 max-w-md mx-auto mt-12 space-y-4">
      <h1 className="text-2xl font-extrabold text-center">🔐 New Password</h1>
      <input className="input" type="password" required minLength={6} placeholder="New password নতুন পাসওয়ার্ড" value={password} onChange={e => setPassword(e.target.value)} />
      <button className="btn-primary w-full">Save সংরক্ষণ</button>
      {msg && <p className="text-sm text-center">{msg}</p>}
    </form>
  );
}
