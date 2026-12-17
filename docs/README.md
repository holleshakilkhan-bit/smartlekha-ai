# SmartLekha AI Documentation

SmartLekha AI is a full-stack AI SaaS for Bangladeshi users, built by Shakil Khan with Next.js, Supabase, and Gemini.

- Live demo: https://smartlekha-ai.vercel.app
- Main README: ../README.md
- Contributing: ../CONTRIBUTING.md
- Changelog: ../CHANGELOG.md
- License: ../LICENSE (MIT)

## Getting started

1. Clone the repository and run npm install.
2. Copy .env.example to .env.local and add your own Supabase and Gemini values. Never commit secrets.
3. Run npm run dev and open the local URL shown in your terminal.

## Tests

Run the smoke test: node --test tests/smoke.test.js

## Project structure

- app/ - Next.js routes and pages
- lib/ - shared helpers and integrations
- public/ - static assets
- docs/ - documentation
- tests/ - smoke tests

## Deployment

The live site is deployed on Vercel. Configure the same environment variables from .env.example in your hosting dashboard.
