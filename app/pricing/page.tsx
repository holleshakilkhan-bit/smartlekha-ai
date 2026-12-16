'use client';
import { useState } from 'react';
import { PLANS } from '@/lib/plans';

export default function Pricing() {
  const [plan, setPlan] = useState<'basic' | 'pro' | 'premium'>('basic');
  const [method, setMethod] = useState<'bkash' | 'nagad'>('bkash');
  const [senderNumber, setSenderNumber] = useState('');
  const [trxId, setTrxId] = useState('');
  const [msg, setMsg] = useState('');
  const bkash = process.env.NEXT_PUBLIC_BKASH_NUMBER;
  const nagad = process.env.NEXT_PUBLIC_NAGAD_NUMBER;
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setMsg('');
    const res = await fetch('/api/payment-request', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ plan, method, senderNumber, trxId }),
    });
    const data = await res.json();
    setMsg(res.ok ? '✅ ' + data.message : '❌ ' + (data.error ?? 'Failed'));
  }
  return (
    <section className="py-10">
      <h1 className="text-3xl font-extrabold text-center mb-6">💎 Pricing মূল্য তালিকা</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {(Object.entries(PLANS) as [string, typeof PLANS.basic][]).map(([key, p]) => (
          <div key={key} className={`card p-6 text-center ${plan === key ? 'ring-2 ring-emerald-400' : ''}`}>
            <div className="font-bold">{p.name}</div>
            <div className="text-3xl font-extrabold my-2">৳{p.priceBdt}</div>
            <p className="text-sm text-slate-500">{p.generations} generations / {p.period}</p>
            {key !== 'free' && <button className="btn-primary mt-4" onClick={() => setPlan(key as typeof plan)}>Select</button>}
          </div>
        ))}
      </div>
      <form onSubmit={submit} className="card p-6 max-w-lg mx-auto space-y-4">
        <h2 className="text-xl font-bold">📱 bKash / Nagad Payment</h2>
        <p className="text-sm text-slate-500">
          Send <b>৳{PLANS[plan].priceBdt}</b> ({PLANS[plan].name}) to{' '}
          {method === 'bkash' ? (bkash ? `bKash ${bkash}` : 'bKash number not configured yet')
                              : (nagad ? `Nagad ${nagad}` : 'Nagad number not configured yet')},
          then submit the TrxID below. Admin verifies manually — no automatic activation. ⏳ Processing time: usually within 1–12 hours (সাধারণত ১–১২ ঘণ্টার মধ্যে যাচাই করে প্ল্যান চালু করা হয়). Status দেখতে Dashboard দেখুন।
        </p>
        <div className="flex gap-2">
          {(['bkash', 'nagad'] as const).map(m => (
            <button type="button" key={m} onClick={() => setMethod(m)}
              className={`px-4 py-1.5 rounded-full font-semibold ${method === m ? 'gradient-bg text-white' : 'bg-slate-100 dark:bg-slate-800'}`}>
              {m === 'bkash' ? 'বিকাশ bKash' : 'নগদ Nagad'}
            </button>
          ))}
        </div>
        <input className="input" required placeholder="Your number আপনার নম্বর (01XXXXXXXXX)" value={senderNumber} onChange={e => setSenderNumber(e.target.value)} />
        <input className="input" required placeholder="Transaction ID (TrxID)" value={trxId} onChange={e => setTrxId(e.target.value)} />
        <button className="btn-primary w-full">Submit payment request</button>
        {msg && <p className="text-sm text-center">{msg}</p>}
      </form>
    </section>
  );
}
