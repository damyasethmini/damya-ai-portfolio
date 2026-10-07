# Damya Sethmini — AI/ML Engineer Portfolio

A clean one-page portfolio built with Next.js, TypeScript, and plain CSS.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Plain responsive CSS
- No paid APIs or external UI libraries

## Run locally

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Production build

```bash
npm run build
npm start
```

## Deploy free on Vercel

1. Create a new GitHub repository.
2. Push this project to it.
3. Sign in to Vercel.
4. Choose **Add New → Project**.
5. Import the GitHub repository.
6. Vercel detects Next.js automatically; keep the defaults and click **Deploy**.

## Before publishing

- `public/resume.pdf` currently contains the resume supplied with this portfolio task. Replace it with your newest final resume PDF when ready.
- Check the email, LinkedIn, and GitHub links in `app/page.tsx`.
- Professional projects are intentionally labeled **Professional work** and do not claim public source-code links.
- Add project-specific GitHub/demo links only when you have real public URLs.
- If you buy a custom domain later, connect it in Vercel project settings.

## Main content file

Most portfolio text and project data are in:

`app/page.tsx`

Global design styles are in:

`app/globals.css`
