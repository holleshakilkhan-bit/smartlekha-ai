import type { Config } from 'tailwindcss';
export default {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: { extend: { colors: { brand: { purple: '#7c3aed', blue: '#2563eb' } } } },
  plugins: [],
} satisfies Config;
