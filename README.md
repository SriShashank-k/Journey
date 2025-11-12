# Timeless Portfolio (Next.js + Tailwind)

A clean, content‑first personal site that stays relevant across roles. Built with Next.js (App Router) and Tailwind.

## Quickstart

```bash
# 1) Node.js 18+
node -v

# 2) Install deps
npm install

# 3) Run locally
npm run dev
```

Open http://localhost:3000

## Customize

- `lib/site.ts` — name, tagline, baseUrl
- `content/projects.ts` — your projects (add/edit here)
- `app/page.tsx` — homepage intro copy
- `app/contact/page.tsx` — your links & email

## Deploy (Vercel)

1. Push this folder to a new GitHub repo
2. Import the repo at https://vercel.com/new
3. Set your domain in `lib/site.ts` (baseUrl)
4. Re‑deploy to update sitemap/OG meta

## Notes

- Projects are data‑driven (no CMS). Add new items in `content/projects.ts`.
- Each project gets a detail page under `/projects/[slug]`.
- Writing & Travel pages include prompts so you can add evergreen content.

Enjoy!
