'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export default function AuthForm({ mode }: { mode: 'login' | 'register' }) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMsg('');
    try {
      const supabase = createClient();
      const { error } = mode === 'register'
        ? await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/auth/callback` } })
        : await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      if (mode === 'register') setMsg('✅ অ্যাকাউন্ট তৈরি হয়েছে। ইমেইল যাচাই করে লগইন করুন।');
      else { router.push('/dashboard'); router.refresh(); }
    } catch (err) { setMsg(err instanceof Error ? err.message : 'Failed'); }
    finally { setBusy(false); }
  }
  return (
    <form onSubmit={submit} className="card p-6 max-w-md mx-auto mt-12 space-y-4">
      <h1 className="text-2xl font-extrabold text-center">{mode === 'register' ? '📝 Register নিবন্ধন' : '🔐 Login লগইন'}</h1>
      <input className="input" type="email" required placeholder="Email ইমেইল" value={email} onChange={e => setEmail(e.target.value)} />
      <input className="input" type="password" required minLength={6} placeholder="Password পাসওয়ার্ড" value={password} onChange={e => setPassword(e.target.value)} />
      <button className="btn-primary w-full" disabled={busy}>{busy ? '…' : mode === 'register' ? 'অ্যাকাউন্ট খুলুন' : 'লগইন করুন'}</button>
      {msg && <p className="text-sm text-center">{msg}</p>}
      {mode === 'login' && <p className="text-sm text-center"><a className="text-emerald-500 font-semibold" href="/forgot-password">Forgot password? পাসওয়ার্ড ভুলে গেছেন?</a></p>}
    </form>
  );
}
