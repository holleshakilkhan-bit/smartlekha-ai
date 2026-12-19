import Link from 'next/link';
import ToolWorkspace from '@/components/ToolWorkspace';
import { PLANS } from '@/lib/plans';

export default function Home() {
  return (
    <>
      <section className="hero-bg text-center py-14 rounded-b-[2.5rem]">
        <span className="particle" style={{ width: 10, height: 10, left: '12%', top: '22%' }} />
        <span className="particle" style={{ width: 7, height: 7, left: '84%', top: '30%', animationDelay: '2s' }} />
        <span className="particle" style={{ width: 5, height: 5, left: '68%', top: '68%', animationDelay: '4s' }} />
        <img src="/founder.jpg" alt="SmartLekha AI" className="w-24 h-24 rounded-full object-cover mx-auto ring-4 ring-emerald-400 shadow-2xl relative" />
        <h1 className="relative text-4xl sm:text-6xl font-extrabold leading-tight mt-5">
          বাংলায় লিখুন <span className="gradient-text">AI দিয়ে</span> ✨
        </h1>
        <p className="relative mt-4 text-lg opacity-80 max-w-2xl mx-auto">
          <span className="typing">২৫টি AI টুল — ক্যাপশন, বিজ্ঞাপন, স্ক্রিপ্ট, ব্লগ, সিভি, প্রম্পট</span>
          <br />SmartLekha AI 2.0 · Made in Bangladesh 🇧🇩 · প্রতিদিন ৩টি ফ্রি!
        </p>
        <div className="relative mt-6 flex justify-center gap-3">
          <a href="#tools" className="btn-primary">🚀 ফ্রি ব্যবহার করুন</a>
          <Link href="/pricing" className="px-5 py-2.5 rounded-full border border-emerald-400 font-bold">Pricing দেখুন</Link>
        </div>
      </section>
      <ToolWorkspace />
      <section className="py-10">
        <h2 className="text-3xl font-extrabold text-center mb-6">💎 Subscription Plans</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.values(PLANS).map(p => (
            <div key={p.name} className="card tool-card p-6 text-center">
              <div className="font-bold">{p.name}</div>
              <div className="text-3xl font-extrabold my-2 gradient-text">৳{p.priceBdt}</div>
              <p className="text-sm opacity-70">{p.generations} credits / {p.period}</p>
              <Link href="/pricing" className="btn-primary inline-block mt-4">Choose</Link>
            </div>
          ))}
        </div>
      </section>
      <section className="py-14">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase bg-emerald-500/10 text-emerald-600 border border-emerald-500/30">Portfolio</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold mt-4">🚀 Featured <span className="gradient-text">Projects</span></h2>
          <p className="opacity-70 mt-3">Production-ready builds by Shakil Khan — from a full-stack food delivery backend and a WhatsApp school automation system to a multi-platform pack of 15 coding projects.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto items-stretch">
          <article className="card tool-card group relative overflow-hidden p-8 text-left shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl flex flex-col">
            <span className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-500" />
            <div className="flex items-start justify-between gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-3xl shadow-lg transition-transform duration-300 group-hover:scale-110">🍔</div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-600 border border-emerald-500/30">● Live Project</span>
            </div>
            <h3 className="text-2xl font-extrabold mt-5">Food Delivery System</h3>
            <p className="opacity-80 mt-2 leading-relaxed flex-1">C# / .NET (ASP.NET Core Web API) দিয়ে তৈরি Food Delivery System — Restaurant, Menu, Cart ও Order system সহ। Web view-তে মেনু দেখে WhatsApp-এ order করা যায়।</p>
            <div className="flex flex-wrap gap-2 mt-5">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-700 border border-emerald-500/20">C#</span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-700 border border-emerald-500/20">.NET 8</span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-700 border border-emerald-500/20">ASP.NET Core</span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-700 border border-emerald-500/20">Swagger</span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-700 border border-emerald-500/20">Cash / bKash</span>
            </div>
            <a href="https://muse.ai/s/food-delivery-system-jxi6xe0xbnxh0xbxt/W00YO0081jzXjy4qIsVKG5aTCAlCDep9lmf7dH3r0" target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center justify-center gap-2 mt-7 self-start">View Live Project <span aria-hidden="true">↗</span></a>
          </article>
          <article className="card tool-card group relative overflow-hidden p-8 text-left shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl flex flex-col">
            <span className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-sky-500" />
            <div className="flex items-start justify-between gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-600 flex items-center justify-center text-3xl shadow-lg transition-transform duration-300 group-hover:scale-110">🧑‍💻</div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-violet-500/10 text-violet-600 border border-violet-500/30">15 Projects</span>
            </div>
            <h3 className="text-2xl font-extrabold mt-5">15 Coding Projects</h3>
            <p className="opacity-80 mt-2 leading-relaxed">A pack of 15 coding projects for Web, Android APK and Mac — explore live demos and builds in my portfolio.</p>
            <div className="grid grid-cols-3 gap-3 mt-5 text-center">
              <div className="rounded-2xl bg-violet-500/10 border border-violet-500/20 py-3"><div className="text-xl font-extrabold gradient-text">15</div><div className="text-xs opacity-70">Projects</div></div>
              <div className="rounded-2xl bg-violet-500/10 border border-violet-500/20 py-3"><div className="text-xl font-extrabold gradient-text">3</div><div className="text-xs opacity-70">Platforms</div></div>
              <div className="rounded-2xl bg-violet-500/10 border border-violet-500/20 py-3"><div className="text-xl font-extrabold gradient-text">Live</div><div className="text-xs opacity-70">Demo</div></div>
            </div>
            <div className="flex flex-wrap gap-2 mt-5 flex-1 content-start">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-violet-500/10 text-violet-700 border border-violet-500/20">🌐 Web</span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-violet-500/10 text-violet-700 border border-violet-500/20">📱 Android APK</span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-violet-500/10 text-violet-700 border border-violet-500/20">💻 Mac</span>
            </div>
            <a href="https://muse.ai/s/15-coding-projects-xjc6xe1axaxuxfsv/7LQGKbIqLygd8bdC37xl1kZgtlrT01_5T-v9FWBcb8o" target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center justify-center gap-2 mt-7 self-start">Explore 15 Projects <span aria-hidden="true">↗</span></a>
          </article>
          <article className="card tool-card group relative overflow-hidden p-8 text-left shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl flex flex-col">
            <span className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-green-400 via-emerald-500 to-teal-600" />
            <div className="flex items-start justify-between gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center text-3xl shadow-lg shadow-green-500/30 transition-transform duration-300 group-hover:scale-110">🏫</div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-green-500/10 text-green-600 border border-green-500/30">● Live Demo</span>
            </div>
            <h3 className="text-2xl font-extrabold mt-5">School Automation System</h3>
            <p className="opacity-80 mt-2 leading-relaxed flex-1">WhatsApp School Automation for Jashore Zilla School — notices, exam results, attendance alerts and fee reminders delivered directly to guardians on WhatsApp.</p>
            <div className="flex flex-wrap gap-2 mt-5">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-500/10 text-green-700 border border-green-500/20">WhatsApp</span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-500/10 text-green-700 border border-green-500/20">Jashore Zilla School</span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-500/10 text-green-700 border border-green-500/20">Notices</span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-500/10 text-green-700 border border-green-500/20">Results</span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-500/10 text-green-700 border border-green-500/20">Attendance</span>
            </div>
            <a href="https://muse.ai/s/school-automation-system-xqxn6xe2xbxf1xvxnxi/KC-0NwoZASeqhKZkXGmsWq-7w61ef80kU-HYOnL5BJE" target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center justify-center gap-2 mt-7 self-start">Open Live Web View <span aria-hidden="true">↗</span></a>
          </article>
        </div>
      </section>
      <section className="card p-8 my-10 text-center">
        <img src="/founder.jpg" alt="Shakil Khan, Founder" className="w-36 h-36 rounded-full object-cover mx-auto ring-4 ring-emerald-400 shadow-xl" />
        <h2 className="text-2xl font-extrabold mt-4">👑 Founder — <span className="gradient-text">Shakil Khan</span></h2>
        <p className="opacity-80 max-w-xl mx-auto mt-2">
          বাংলাদেশের মানুষের জন্য সহজ বাংলায় শক্তিশালী AI টুল পৌঁছে দেওয়াই SmartLekha AI-এর লক্ষ্য।          <br />Jessore, Bangladesh থেকে তৈরি — Made in Bangladesh 🇧🇩
        </p>
      </section>
      
    </>
  );
}
