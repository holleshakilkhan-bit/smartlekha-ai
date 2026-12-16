import Link from 'next/link';
import ToolWorkspace from '@/components/ToolWorkspace';
import { PLANS } from '@/lib/plans';

export default function Home() {
  return (
    <>
      <section className="text-center py-14">
        <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight">
          বাংলায় লিখুন <span className="gradient-text">AI দিয়ে</span> ✨
        </h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
          ফেসবুক ক্যাপশন, পণ্যের বিবরণ, বিজ্ঞাপন, ব্লগ, সিভি — সব এক জায়গায়।
          AI writing tools made for Bangladesh. প্রতিদিন ৩টি ফ্রি!
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <a href="#tools" className="btn-primary">🚀 ফ্রি ব্যবহার করুন</a>
          <Link href="/pricing" className="px-5 py-2.5 rounded-full border font-semibold">Pricing দেখুন</Link>
        </div>
      </section>
      <ToolWorkspace />
      <section className="py-10">
        <h2 className="text-3xl font-extrabold text-center mb-6">💎 Subscription Plans</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.values(PLANS).map(p => (
            <div key={p.name} className="card p-6 text-center">
              <div className="font-bold">{p.name}</div>
              <div className="text-3xl font-extrabold my-2">৳{p.priceBdt}</div>
              <p className="text-sm text-slate-500">{p.generations} generations / {p.period}</p>
              <Link href="/pricing" className="btn-primary inline-block mt-4">Choose</Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
