## Copilot instructions — Cosmic landing (concise)

Short: this is a Next.js App Router website (TypeScript + Tailwind + Framer Motion). Use the notes below to be productive immediately.

1) Quick commands
- Start dev server: npm run dev
- Build: npm run build
- Start prod (after build): npm run start
- Lint: npm run lint

2) High-level architecture
- Next.js App Router under `src/app` — routes use layout.tsx / page.tsx pattern.
- UI lives in `src/components` (stateless and client components). Many components opt into client behavior with a top-line 'use client'.
- Global data/utilities in `src/lib` (see `seo.ts`, `structured-data.ts`).
- Translations are implemented in `src/contexts/LanguageContext.tsx` — the `t(key)` function maps keys to English/Spanish strings. Update that file to change copy or add keys.
- Server-side API route: `src/app/api/contact/route.ts` — uses Nodemailer (see package.json dependency).
- Static assets (images/icons) are in `public/` (e.g., `public/Portfolio-Images`). Use `next/image` with these paths.

3) Conventions & patterns to follow
- Client vs server: components using state, effects or browser-only APIs must include 'use client' (examples: `src/components/Portfolio.tsx`, `Testimonials.tsx`).
- Animations: use `framer-motion` for entry/hover transitions (consistent across components). Keep transitions small and GPU-friendly.
- Styling: Tailwind v4 and `globals.css` in `src/app`; prefer utility classes over custom CSS unless necessary.
- i18n: simple in-file translation object in `LanguageContext.tsx`. To add languages or keys, edit the `translations` object and ensure keys are used via `t('...')` in components.
- Images: use `next/image` `fill`/`sizes` patterns seen in `Portfolio.tsx` to preserve layout shifts and optimize delivery.
- IntersectionObserver is used for scroll-triggered animations/stats (see `Portfolio.tsx` stats observer). Follow that pattern for new on-scroll effects.

4) Integration points & gotchas
- Contact route uses `nodemailer` — ensure environment variables for SMTP are set in deployment when testing email sending.
- No unit tests present by default. Linting can be run with `npm run lint`.

5) Debugging front-end console errors you reported
- Errors like “Uncaught ReferenceError: _0x17ef94 is not defined” or “contentScript.js:1 Uncaught SyntaxError: Cannot use import statement outside a module” typically originate from browser extensions or injected VM scripts — not from Next.js source files. How to confirm:
	- Open DevTools → Sources and inspect the origin of the VMxxx or contentScript.js entry (top-left shows the file's origin). If it belongs to an extension (chrome-extension://) it is external.
	- Reproduce in an incognito window with extensions disabled (or disable extensions temporarily). If errors disappear, they were injected by an extension.
	- If you still see `Cannot use import statement outside a module` for a file served by your app, search `public/` for raw .js files containing `import` (this project does not ship such files by default).

6) Files to open first (examples)
- `src/contexts/LanguageContext.tsx` — central translations & `useLanguage()` hook
- `src/components/Portfolio.tsx` — shows IntersectionObserver + animated counters + `next/image` usage
- `src/app/api/contact/route.ts` — server route (email handling)
- `src/lib/seo.ts` and `src/lib/structured-data.ts` — SEO helpers used in layouts
- `tailwind.config.ts`, `postcss.config.mjs`, `next.config.ts` — build and tooling configs

7) Small actionable rules for code changes
- Preserve 'use client' lines when converting a component to client behavior.
- Add translation keys only in `LanguageContext.tsx` and reference them via `t('key.path')` in components.
- Keep animations in framer-motion and avoid heavyweight libraries that increase bundle size.

If you want, I can:
- add quick developer checks to the repo (small script to detect raw import statements in public/) or
- run the dev build and smoke-test the contact API locally and report any errors.

Please tell me which follow-up you prefer or if you'd like extra examples added to this file.