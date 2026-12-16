'use client';
import { useEffect, useState } from 'react';
export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => { setDark(document.documentElement.classList.contains('dark')); }, []);
  return (
    <button aria-label="Toggle theme" className="text-xl px-2"
      onClick={() => { const d = !dark; setDark(d); document.documentElement.classList.toggle('dark', d); localStorage.theme = d ? 'dark' : 'light'; }}>
      {dark ? '☀️' : '🌙'}
    </button>
  );
}
