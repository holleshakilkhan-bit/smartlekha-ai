'use client';
import { useEffect, useMemo, useState } from 'react';
import { TOOLS, CATEGORIES, type ToolKey } from '@/lib/tools';

export default function ToolWorkspace() {
  const [tool, setTool] = useState<ToolKey>('facebook-caption');
  const [input, setInput] = useState('');
  const [lang, setLang] = useState<'bn' | 'en'>('bn');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [credits, setCredits] = useState<number | null>(null);
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<string>('All');
  const [favs, setFavs] = useState<string[]>([]);
  const [recent, setRecent] = useState<string[]>([]);

  useEffect(() => {
    try {
      setFavs(JSON.parse(localStorage.getItem('sl-favs') ?? '[]'));
      setRecent(JSON.parse(localStorage.getItem('sl-recent') ?? '[]'));
    } catch {}
  }, []);
  function pick(key: ToolKey) {
    setTool(key); document.getElementById('generator-input')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(() => document.getElementById('generator-input')?.focus({ preventScroll: true }), 450);
    const r = [key, ...recent.filter(x => x !== key)].slice(0, 5);
    setRecent(r); localStorage.setItem('sl-recent', JSON.stringify(r));
  }
  function toggleFav(key: string) {
    const f = favs.includes(key) ? favs.filter(x => x !== key) : [...favs, key];
    setFavs(f); localStorage.setItem('sl-favs', JSON.stringify(f));
  }
  const visible = useMemo(() => TOOLS.filter(t =>
    (cat === 'All' || t.category === cat) &&
    (t.en + t.bn).toLowerCase().includes(query.toLowerCase())), [cat, query]);

  async function generate() {
    setLoading(true); setError(''); setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tool, input, lang }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? 'Generation failed');
      setOutput(data.output);
      if (typeof data.remaining === 'number') setCredits(data.remaining);
    } catch (e) { setError(e instanceof Error ? e.message : 'Something went wrong'); }
    finally { setLoading(false); }
  }
  function download() {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([output], { type: 'text/plain;charset=utf-8' }));
    a.download = `smartlekha-${tool}.txt`; a.click();
  }
  const chip = (t: (typeof TOOLS)[number]) => (
    <button key={t.key} onClick={() => pick(t.key)} className="card px-3 py-1.5 text-sm font-semibold">
      {t.icon} {t.bn}
    </button>
  );
  return (
    <section id="tools" className="py-10">
      <input className="input mb-4" placeholder="🔍 টুল খুঁজুন… Search tools" value={query}
        onChange={e => setQuery(e.target.value)} />
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
        {CATEGORIES.map(c => (
          <button key={c} onClick={() => setCat(c)}
            className={`px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap ${cat === c ? 'gradient-bg' : 'card'}`}>{c}</button>
        ))}
      </div>
      {favs.length > 0 && <div className="mb-3"><div className="text-sm font-bold mb-1">⭐ Favorite</div>
        <div className="flex flex-wrap gap-2">{TOOLS.filter(t => favs.includes(t.key)).map(chip)}</div></div>}
      {recent.length > 0 && <div className="mb-4"><div className="text-sm font-bold mb-1">🕘 Recently used</div>
        <div className="flex flex-wrap gap-2">{TOOLS.filter(t => recent.includes(t.key)).map(chip)}</div></div>}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-6">
        {visible.map((t, i) => (
          <div key={t.key} className={`card tool-card p-4 relative ${tool === t.key ? 'ring-2 ring-emerald-400' : ''}`}
            style={{ animationDelay: `${Math.min(i, 12) * 40}ms` }}>
            <button aria-label="favorite" className="absolute top-2 right-2"
              onClick={() => toggleFav(t.key)}>{favs.includes(t.key) ? '⭐' : '☆'}</button>
            <button className="text-left w-full" onClick={() => pick(t.key)}>
              <div className="text-3xl mb-1">{t.icon}</div>
              <div className="font-bold text-sm">{t.bn}</div>
              <div className="text-xs opacity-60">{t.en}</div>
            </button>
          </div>
        ))}
      </div>
      <div className="card p-5">
        <div className="flex gap-2 mb-3 items-center">
          {(['bn', 'en'] as const).map(l => (
            <button key={l} onClick={() => setLang(l)}
              className={`px-4 py-1.5 rounded-full text-sm font-bold ${lang === l ? 'gradient-bg' : 'card'}`}>
              {l === 'bn' ? 'বাংলা' : 'English'}
            </button>
          ))}
          {credits !== null && <span className="ml-auto text-sm">Credits left: <b>{credits}</b></span>}
        </div>
        {credits !== null && <div className="credit-bar mb-3"><div style={{ width: `${Math.min(100, credits * 10)}%` }} /></div>}
        <textarea className="input min-h-32" value={input} onChange={e => setInput(e.target.value)}
          id="generator-input" placeholder={tool === 'cv-maker' ? 'এখানে লিখুন… যেমন: আপনার নাম, শিক্ষা, অভিজ্ঞতা ও দক্ষতা দিন — সিভি তৈরি হবে' : tool === 'facebook-caption' ? 'এখানে লিখুন… যেমন: ঈদের পাঞ্জাবির জন্য ফেসবুক ক্যাপশন, দাম ১,৪৯০ টাকা' : 'এখানে লিখুন… ' + (TOOLS.find(t => t.key === tool)?.bn ?? '') + ' এর জন্য আপনার তথ্য দিন'} maxLength={4000} />
        <button className="btn-primary mt-3 w-full sm:w-auto" disabled={loading || !input.trim()} onClick={generate}>
          {loading ? 'তৈরি হচ্ছে…' : '✨ Generate তৈরি করুন'}
        </button>
        {loading && <div className="mt-5 space-y-2"><div className="skeleton h-4 w-3/4" /><div className="skeleton h-4 w-full" /><div className="skeleton h-4 w-2/3" /></div>}
        {error && <p className="mt-3 text-red-500 text-sm">❌ {error}</p>}
        {output && (
          <div className="mt-5">
            <pre className="whitespace-pre-wrap rounded-2xl p-4 text-sm leading-relaxed bg-emerald-500/10">{output}</pre>
            <div className="flex gap-2 mt-3">
              <button className="btn-primary" onClick={() => navigator.clipboard.writeText(output)}>📋 Copy কপি</button>
              <button className="btn-primary" onClick={download}>⬇️ Download</button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
