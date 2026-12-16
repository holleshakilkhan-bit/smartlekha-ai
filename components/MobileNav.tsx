'use client';
import { useState } from 'react';
import Link from 'next/link';
export default function MobileNav() {
  const [open, setOpen] = useState(false);
  return (
    <span className="sm:hidden relative">
      <button aria-label="Menu" className="text-2xl px-1" onClick={() => setOpen(!open)}>☰</button>
      {open && (
        <span className="absolute right-0 top-10 card p-3 flex flex-col gap-2 w-44 z-50">
          <Link href="/pricing" onClick={() => setOpen(false)}>💎 Pricing মূল্য</Link>
          <Link href="/dashboard" onClick={() => setOpen(false)}>📊 Dashboard</Link>
          <Link href="/login" onClick={() => setOpen(false)}>🔐 Login</Link>
          <Link href="/contact" onClick={() => setOpen(false)}>📞 Contact</Link>
        </span>
      )}
    </span>
  );
}
