<div align="center">

# ✨ SmartLekha AI

### Full-stack AI SaaS for Bangladeshi users — Bengali + English AI writing tools

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Now-2ea44f?style=for-the-badge&logo=vercel&logoColor=white)](https://smartlekha-ai.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js_15-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![Gemini](https://img.shields.io/badge/Google_Gemini-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)](https://ai.google.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

**[🚀 Live Demo](https://smartlekha-ai.vercel.app)** · **[💻 Source Code](https://github.com/holleshakilkhan-bit/smartlekha-ai)** · **[🌐 Author Portfolio](https://shakilkhan11265.netlify.app/)**

</div>

---

## 📖 About

**SmartLekha AI** is a production-ready, full-stack AI SaaS platform built specifically for **Bangladeshi users**. It combines eight Bengali + English AI writing tools with real authentication, a Postgres database, subscription plans and local **bKash / Nagad** payments — all secured server-side.

> AI writing made simple for Bangladesh 🇧🇩 — captions, ads, blogs, CVs and more, in Bengali and English.

## 🤖 AI Features

| # | Tool | What it does |
| --- | --- | --- |
| 1 | 📘 **Facebook Caption Generator** | Scroll-stopping captions for posts and pages |
| 2 | 🛍️ **Product Description Generator** | Selling copy for online shops and F-commerce |
| 3 | 🎬 **YouTube Script Generator** | Ready-to-record video scripts |
| 4 | 📣 **Facebook Ads Copy Generator** | Ad copy that converts |
| 5 | ✍️ **AI Blog Writer** | Full blog posts in Bengali or English |
| 6 | 🌐 **Bengali ⇄ English Translator** | Natural, accurate translation both ways |
| 7 | 📄 **AI CV Writer** | Professional CVs that get noticed |
| 8 | 💬 **AI Chat Assistant** | Ask anything, anytime |

## 🛠️ Tech Stack

| Layer | Technology |
| --- | --- |
| 🎨 **Frontend** | Next.js 15 + Tailwind CSS — mobile-first, dark/light mode, purple-blue gradient |
| 🗄️ **Backend & Database** | Supabase — authentication + Postgres with Row Level Security |
| 🤖 **AI** | Google Gemini API — called only from secure server-side API routes |
| 🛡️ **Protection** | Server-side usage limits + rate limiting (10 req/min/user) |
| ☁️ **Deployment** | Vercel |

## 💎 Subscription Plans

| Plan | Price | Generations |
| --- | --- | --- |
| 🆓 Free | ৳0 | 3 / day |
| ⭐ Basic | ৳99 / month | 100 / month |
| 🔥 Pro | ৳199 / month | 300 / month |
| 👑 Premium | ৳499 / month | 800 / month |

Payment via **bKash / Nagad** with **manual admin verification** (no fake payment success). Approved plans expire after **30 days**.

## 🔐 Security

- 🔑 API keys live only in server environment variables — never in frontend or GitHub
- 🚫 `.env` is gitignored; see `.env.example`
- 🧱 **RLS:** users can only read/write their own rows; plan changes only via service role
- 👑 Admin dashboard restricted to `ADMIN_EMAILS` (checked server-side)
- 🧾 Unique TrxID constraint prevents payment replay

## 🚀 Setup & Deployment

1. Create a [Supabase](https://supabase.com) project.
2. Run `supabase/schema.sql` in Supabase Dashboard → SQL Editor.
3. Copy `.env.example` to `.env.local` and fill in your keys (never commit `.env`).
4. Install and run locally:

   ```bash
   npm install
   npm run dev
   ```

5. Deploy to **Vercel** and add the same env vars in Vercel → Settings → Environment Variables.
6. Set `NEXT_PUBLIC_SITE_URL` to your Vercel domain.
7. In Supabase → Authentication → URL Configuration, set Site URL + Redirect URL (`https://your-domain.vercel.app/auth/callback`) for email verification and Google login.

### Environment Variables

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=   # server only
GEMINI_API_KEY=              # server only
ADMIN_EMAILS=you@example.com
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

> ⚠️ **Note:** Without the Gemini key, the app still runs — users get a friendly error instead of AI output.

## 👤 Author

**Shakil Khan** — AI Solutions Developer & Web Designer, Founder of SmartLekha AI & Khan Enterprises, from Jessore, Bangladesh 🇧🇩

| Platform | Link |
| --- | --- |
| 🌐 Portfolio | [shakilkhan11265.netlify.app](https://shakilkhan11265.netlify.app/) |
| 🐙 GitHub | [@holleshakilkhan-bit](https://github.com/holleshakilkhan-bit) |
| 💼 Fiverr | [fiverr.com/shakilkhan11265](https://www.fiverr.com/shakilkhan11265) |
| ▶️ YouTube | [@AIwithShakilKhan](https://www.youtube.com/@AIwithShakilKhan) |
| ✉️ Email | [holle.shakilkhan@gmail.com](mailto:holle.shakilkhan@gmail.com) |

---

<div align="center">

⭐ **If you like this project, give it a star!** ⭐

Made with ❤️ in Jessore, Bangladesh 🇧🇩

</div>

## 🚀 Live Demo


[![Live Demo](https://img.shields.io/badge/Live_Demo-Open_the_Live_Site-2ea44f?style=for-the-badge)](https://smartlekha-ai.vercel.app)

**👉 [Open the live demo: smartlekha-ai.vercel.app](https://smartlekha-ai.vercel.app)**

## 📸 Screenshot

[![SmartLekha AI live site screenshot](https://api.microlink.io/?url=https%3A%2F%2Fsmartlekha-ai.vercel.app&screenshot=true&meta=false&embed=screenshot.url)](https://smartlekha-ai.vercel.app)

*Live screenshot of [smartlekha-ai.vercel.app](https://smartlekha-ai.vercel.app) — click the image to open the live demo.*

## Automation

<!-- automation-note:start -->
> Automation note: CI code testing, code quality checks, CodeQL security scanning and Dependabot dependency updates are enabled via GitHub Actions. Last automated README check: 2026-12-21 (UTC).
<!-- automation-note:end -->
