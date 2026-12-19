import type { Config } from 'tailwindcss';

// Theme 3 — Midnight Ocean: deep navy / ocean blue with cyan accents.
// Existing utility classes keep working; only their theme colors change
// (e.g. emerald/green -> cyan, amber/yellow -> sky, violet -> ocean blue).
// Red is intentionally left unchanged for errors/destructive actions.
const cyan = { 50: '#ecfeff', 100: '#cffafe', 200: '#a5f3fc', 300: '#67e8f9', 400: '#22d3ee', 500: '#06b6d4', 600: '#0891b2', 700: '#0e7490', 800: '#155e75', 900: '#164e63', 950: '#083344' };
const sky = { 50: '#f0f9ff', 100: '#e0f2fe', 200: '#bae6fd', 300: '#7dd3fc', 400: '#38bdf8', 500: '#0ea5e9', 600: '#0284c7', 700: '#0369a1', 800: '#075985', 900: '#0c4a6e', 950: '#082f49' };
const blue = { 50: '#eff6ff', 100: '#dbeafe', 200: '#bfdbfe', 300: '#93c5fd', 400: '#60a5fa', 500: '#3b82f6', 600: '#2563eb', 700: '#1d4ed8', 800: '#1e40af', 900: '#1e3a8a', 950: '#172554' };
const navy = { 50: '#f0f9ff', 100: '#e0f2fe', 200: '#bae6fd', 300: '#cbd5e1', 400: '#94a3b8', 500: '#64748b', 600: '#475569', 700: '#1e3a5f', 800: '#0a2540', 900: '#071a33', 950: '#020b1f' };

export default {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { purple: '#0284c7', blue: '#2563eb', navy: '#020b1f', ocean: '#0369a1', cyan: '#22d3ee' },
        emerald: cyan,
        green: cyan,
        teal: cyan,
        lime: cyan,
        amber: sky,
        yellow: sky,
        orange: blue,
        violet: blue,
        purple: blue,
        indigo: blue,
        fuchsia: cyan,
        pink: sky,
        rose: blue,
        cyan,
        sky,
        blue,
        slate: navy,
        gray: navy,
        zinc: navy,
        neutral: navy,
        stone: navy,
      },
    },
  },
  plugins: [],
} satisfies Config;
