# Naresh Kumar Purohit: portfolio

Personal website with case studies, live projects and a downloadable CV.
Built with Next.js 14 (App Router), TypeScript and Tailwind CSS. No backend.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Change the content

| What | Where |
|---|---|
| Text, projects, jobs, skills, links | `lib/content.ts` |
| Home page intro and About text | `app/page.tsx` |
| Contact text | `components/Contact.tsx` |
| Colours (light and dark) | top of `app/globals.css` |
| Photo | `public/naresh.jpg` |
| Project screenshots | `public/work/` |

A new entry in `cases` in `lib/content.ts` creates its own page at `/work/<slug>`.

## Update the CV

The PDF is printed from the page `/cv` (`app/cv/page.tsx`):

1. Edit `app/cv/page.tsx`, run `npm run dev` and open `http://localhost:3000/cv` in Chrome.
2. Print, choose "Save as PDF", A4, and turn background graphics on.
3. Save it as `public/Naresh_Purohit_CV.pdf`. Check that it is still one page.

The file is public, so it has no phone number.

## Deploy

The site is made for Vercel, which detects Next.js without extra settings.

© Naresh Kumar Purohit. All rights reserved.
