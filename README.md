# Ksenda landing

Single-page marketing site for [Ksenda](../app-ksenda) — the multi-tenant cold-email instrument. Static. Deployable to Vercel as a standalone project.

## Stack

- Next.js 16 (App Router) + React 19
- Tailwind CSS v4 (CSS-first `@theme` config in `src/app/globals.css`)
- shadcn-style primitives: `Button`, `Accordion` (in `src/components/ui/`)
- Radix UI Accordion + Slot
- lucide-react icons
- Geist Sans + Geist Mono via `next/font/google`

## Local dev

```bash
npm install
npm run dev
# http://localhost:3000
```

## Production build

```bash
npm run build
npm start
```

The whole site prerenders to a single static `/` route plus auto-generated `icon.png` / `apple-icon.png` from `src/app/`.

## Deploy on Vercel

1. Push this folder to its own repo, **or** point Vercel at the monorepo and set **Root Directory** to `landing/`.
2. **Framework Preset:** Next.js (auto-detected).
3. **Build Command:** default (`next build`).
4. **Output Directory:** default (`.next`).
5. **Environment variables:** none required.
   - Optional: set `NEXT_PUBLIC_SITE_URL` to the canonical landing URL (defaults to `https://ksenda.com`). Used for the OG `metadataBase` and the canonical link.

The CTA buttons link to `https://app.ksenda.com/login` and `https://app.ksenda.com/register`. Update them in `src/components/sections/{site-nav,hero,final-cta,site-footer}.tsx` if the app URL changes.

## Where things live

```
src/
├── app/
│   ├── globals.css          design tokens (OKLCH, type, hairlines, motion)
│   ├── icon.png             favicon (auto-picked up by Next)
│   ├── apple-icon.png       apple touch icon
│   ├── layout.tsx           root layout + metadata
│   └── page.tsx             composes the sections
├── components/
│   ├── brand-mark.tsx       K-checkmark image wrapper
│   ├── sections/            one file per landing section
│   │   ├── site-nav.tsx
│   │   ├── hero.tsx
│   │   ├── pipeline.tsx
│   │   ├── byok.tsx
│   │   ├── refusals.tsx
│   │   ├── pricing.tsx
│   │   ├── faq.tsx
│   │   ├── final-cta.tsx
│   │   └── site-footer.tsx
│   └── ui/                  shadcn primitives
│       ├── button.tsx
│       └── accordion.tsx
└── lib/
    └── utils.ts             cn() helper
```

Copy edits live in their section file. The FAQ list is the array at the top of `src/components/sections/faq.tsx`. The pipeline states are in `src/components/sections/pipeline.tsx`. The five refusals are in `src/components/sections/refusals.tsx`.

## Design context

See `PRODUCT.md` for users, brand voice, anti-references, and strategic principles. The visual identity is dark-only, warm-violet-tinted neutrals, with the brand purple as the only accent. No gradient text, no glass cards, no three-card "How it works" grid.

## License

The Ksenda landing page is published as **source-available**
under the [PolyForm Noncommercial 1.0.0](LICENSE) license, so
the design and copy choices behind the Ksenda brand can be
studied and learned from.

**Brand assets, logo, the "K" mark, and the literal marketing
copy are not licensed for reuse** even noncommercially. Do
not copy this site (or substantially similar adaptations) to
promote any product or service other than Ksenda.

For commercial use questions, email `hakan@ksenda.com`.
