'use client';
import { useState } from 'react';
import { TOOLS, type ToolKey } from '@/lib/tools';

export default function ToolWorkspace() {
  const [tool, setTool] = useState<ToolKey>('facebook-caption');
  const [input, setInput] = useState('');
  const [lang, setLang] = useState<'bn' | 'en'>('bn');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [credits, setCredits] = useState<number | null>(null);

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
  return (
    <section id="tools" className="py-10">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {TOOLS.map(t => (
          <button key={t.key} onClick={() => setTool(t.key)}
            className={`card p-4 text-left transition hover:-translate-y-0.5 ${tool === t.key ? 'ring-2 ring-violet-500' : ''}`}>
            <div className="text-3xl mb-1">{t.icon}</div>
            <div className="font-bold text-sm">{t.bn}</div>
            <div className="text-xs text-slate-500">{t.en}</div>
          </button>
        ))}
      </div>
      <div className="card p-5">
        <div className="flex gap-2 mb-3">
          {(['bn', 'en'] as const).map(l => (
            <button key={l} onClick={() => setLang(l)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold ${lang === l ? 'gradient-bg text-white' : 'bg-slate-100 dark:bg-slate-800'}`}>
              {l === 'bn' ? 'বাংলা' : 'English'}
            </button>
          ))}
          {credits !== null && <span className="ml-auto text-sm">Remaining credits: <b>{credits}</b></span>}
        </div>
        <textarea className="input min-h-32" value={input} onChange={e => setInput(e.target.value)}
          placeholder="এখানে লিখুন… যেমন: ঈদের পাঞ্জাবির জন্য ফেসবুক ক্যাপশন, দাম ১,৪৯০ টাকা" maxLength={4000} />
        <button className="btn-primary mt-3 w-full sm:w-auto" disabled={loading || !input.trim()} onClick={generate}>
          {loading ? 'তৈরি হচ্ছে…' : '✨ Generate তৈরি করুন'}
        </button>
        {error && <p className="mt-3 text-red-600 text-sm">{error}</p>}
        {output && (
          <div className="mt-5">
            <pre className="whitespace-pre-wrap bg-slate-50 dark:bg-slate-800 rounded-xl p-4 text-sm leading-relaxed">{output}</pre>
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
