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
      <section className="py-10">
        <h2 className="text-3xl font-extrabold text-center mb-6">🚀 New Project</h2>
        <div className="card tool-card p-6 text-center max-w-2xl mx-auto">
          <div className="text-5xl mb-3">🍔</div>
          <h3 className="text-2xl font-extrabold">Food Delivery System</h3>
          <p className="opacity-80 mt-2">C# / .NET (ASP.NET Core Web API) দিয়ে তৈরি Food Delivery System — Restaurant, Menu, Cart ও Order system সহ। Web view-তে menu দেখে WhatsApp-এ order করা যায়।</p>
          <p className="text-sm opacity-70 mt-2">Tech: C# · .NET 8 · ASP.NET Core · Swagger · Cash / bKash manual payment</p>
          <a href="https://muse.ai/s/food-delivery-system-jxi6xe0xbnxh0xbxt/W00YO0081jzXjy4qIsVKG5aTCAlCDep9lmfe8aITQSA" target="_blank" rel="noopener noreferrer" className="btn-primary inline-block mt-4">🍔 Live Web View দেখুন</a>
        </div>
      </section>
      <section className="py-10">
        <h2 className="text-3xl font-extrabold text-center mb-6">💻 Coding Projects</h2>
        <div className="card tool-card p-6 text-center max-w-2xl mx-auto">
          <div className="text-5xl mb-3">🧑‍💻</div>
          <h3 className="text-2xl font-extrabold">15 Coding Projects</h3>
          <p className="opacity-80 mt-2">A pack of 15 coding projects for Web, Android APK and Mac — explore the projects, live demos and builds in my portfolio.</p>
          <p className="text-sm opacity-70 mt-2">Web · Android APK · Mac</p>
          <a href="https://shakilkhan11265.netlify.app/" target="_blank" rel="noopener noreferrer" className="btn-primary inline-block mt-4">View Portfolio</a>
        </div>
      </section>
      <section className="card p-8 my-10 text-center">
        <img src="/founder.jpg" alt="Shakil Khan, Founder" className="w-36 h-36 rounded-full object-cover mx-auto ring-4 ring-amber-300 shadow-2xl" />
        <h2 className="text-2xl font-extrabold mt-4">👑 Founder — <span className="gradient-text">Shakil Khan</span></h2>
        <p className="opacity-80 max-w-xl mx-auto mt-2">
          বাংলাদেশের মানুষের জন্য সহজ বাংলায় শক্তিশালী AI টুল পৌঁছে দেওয়াই SmartLekha AI-এর লক্ষ্য।
          Jessore, Bangladesh থেকে তৈরি — Made in Bangladesh 🇧🇩
        </p>
      </section>
    </>
  );
}
