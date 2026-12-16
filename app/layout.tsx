import type { Metadata } from 'next';
import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';
import MobileNav from '@/components/MobileNav';
import './globals.css';

export const metadata: Metadata = {
  title: 'SmartLekha AI 2.0 — বাংলায় AI লেখার টুল',
  description: 'Facebook caption, product description, YouTube script, ads copy, blog, translator, CV writer and AI chat for Bangladeshi users. ফ্রি শুরু করুন।',
  keywords: ['AI writer Bangladesh', 'বাংলা AI', 'Facebook caption generator', 'SmartLekha'],
  openGraph: { title: 'SmartLekha AI', description: 'বাংলাদেশিদের জন্য AI লেখার টুল', type: 'website' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: "if(localStorage.theme==='dark'||(!('theme' in localStorage)&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')" }} />
        <header className="sticky top-0 z-40 backdrop-blur bg-white/80 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800">
          <nav className="max-w-6xl mx-auto flex items-center gap-4 px-4 py-3">
            <Link href="/" className="flex items-center gap-2"><img src="/founder.jpg" alt="SmartLekha AI logo" className="w-10 h-10 rounded-full object-cover ring-2 ring-emerald-400" /><span className="text-xl font-extrabold gradient-text">SmartLekha AI <span className="text-sm">2.0</span></span></Link>
            <div className="ml-auto flex items-center gap-3 text-sm font-medium">
              <Link href="/pricing" className="hidden sm:inline">Pricing মূল্য</Link>
              <Link href="/dashboard" className="hidden sm:inline">Dashboard</Link>
              <Link href="/login">Login</Link>
              <Link href="/register" className="btn-primary !px-4 !py-1.5">ফ্রি শুরু</Link>
              <ThemeToggle />
              <MobileNav />
            </div>
          </nav>
        </header>
        <main className="max-w-6xl mx-auto px-4">{children}</main>
        <footer className="border-t border-slate-200 dark:border-slate-800 mt-16">
          <div className="max-w-6xl mx-auto px-4 py-8 flex flex-wrap gap-4 text-sm">
            <span className="flex items-center gap-2"><img src="/founder.jpg" alt="Founder" className="w-8 h-8 rounded-full object-cover" />© 2026 SmartLekha AI · Shakil Khan · Made in Bangladesh 🇧🇩</span>
            <span className="ml-auto flex gap-4">
              <Link href="/privacy">Privacy Policy</Link>
              <Link href="/terms">Terms</Link>
              <Link href="/contact">Contact</Link>
            </span>
          </div>
        </footer>
        <nav className="sm:hidden fixed bottom-0 inset-x-0 z-40 backdrop-blur bg-white/85 dark:bg-black/70 border-t border-emerald-500/20">
          <div className="grid grid-cols-4 text-center text-xs font-bold py-2">
            <Link href="/">🏠<br/>Home</Link>
            <Link href="/#tools">🧰<br/>Tools</Link>
            <Link href="/pricing">💎<br/>Pricing</Link>
            <Link href="/dashboard">📊<br/>Dashboard</Link>
          </div>
        </nav>
        <div className="h-16 sm:hidden" />
      </body>
    </html>
  );
}
