# ✨ SmartLekha AI

Full-stack AI SaaS for Bangladeshi users — Bengali + English AI writing tools.
By [Shakil Khan](https://github.com/holleshakilkhan-bit), Jessore, Bangladesh 🇧🇩

## 🤖 AI Features
1. 📘 Facebook Caption Generator
2. 🛍️ Product Description Generator
3. 🎬 YouTube Script Generator
4. 📣 Facebook Ads Copy Generator
5. ✍️ AI Blog Writer
6. 🌐 Bengali ⇄ English Translator
7. 📄 AI CV Writer
8. 💬 AI Chat Assistant

## 🛠️ Tech Stack
- **Next.js 15 + Tailwind CSS** (mobile-first, dark/light mode, purple-blue gradient)
- **Supabase** — authentication + Postgres database with Row Level Security
- **Google Gemini API** — called only from secure server-side API routes
- Server-side usage limits + rate limiting (10 req/min/user)

## 💎 Subscription
| Plan | Price | Generations |
|---|---|---|
| Free | ৳0 | 3 / day |
| Basic | ৳99/month | 100 / month |
| Pro | ৳199/month | 300 / month |
| Premium | ৳499/month | 800 / month |

Payment: bKash / Nagad with **manual admin verification** (no fake payment success).
Approved plans expire after **30 days**.

## 🔐 Security
- API keys live only in server environment variables — never in frontend or GitHub
- `.env` is gitignored; see `.env.example`
- RLS: users can only read/write their own rows; plan changes only via service role
- Admin dashboard restricted to `ADMIN_EMAILS` (checked server-side)
- Unique TrxID constraint prevents payment replay

## 🚀 Setup & Deployment
1. Create a [Supabase](https://supabase.com) project.
2. Run `supabase/schema.sql` in Supabase Dashboard → SQL Editor.
3. Get a Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey).
4. Copy `.env.example` to `.env.local` and fill in values.
5. Local run:
   ```bash
   npm install
   npm run dev
   ```
6. Deploy on [Vercel](https://vercel.com): import this repo, add the same
   environment variables in Project Settings → Environment Variables, deploy.
   **Do not deploy until env vars are set** — the app clearly reports
   missing configuration instead of faking responses.

## 📁 Project Structure
```
app/            Pages + API routes (generate, payment-request, admin)
components/     ToolWorkspace, AuthForm, ThemeToggle, AdminActions
lib/            Plans, tools, Supabase clients
supabase/       schema.sql (tables, trigger, RLS policies)
```

---
Made with ❤️ in Jessore, Bangladesh 🇧🇩
