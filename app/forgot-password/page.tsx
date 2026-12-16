'use client';
import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (error) throw error;
      setMsg('✅ পাসওয়ার্ড রিসেটের লিংক আপনার ইমেইলে পাঠানো হয়েছে।');
    } catch (err) { setMsg(err instanceof Error ? err.message : 'Failed'); }
  }
  return (
    <form onSubmit={submit} className="card p-6 max-w-md mx-auto mt-12 space-y-4">
      <h1 className="text-2xl font-extrabold text-center">🔑 Forgot Password</h1>
      <input className="input" type="email" required placeholder="Email ইমেইল" value={email} onChange={e => setEmail(e.target.value)} />
      <button className="btn-primary w-full">Reset link পাঠান</button>
      {msg && <p className="text-sm text-center">{msg}</p>}
    </form>
  );
}
