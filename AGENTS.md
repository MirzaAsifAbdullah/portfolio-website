<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project

Early-stage personal portfolio: single App Router route at `src/app/page.tsx` (placeholder), root layout in `src/app/layout.tsx`. No backend, tests, or CI configured.

- Stack: Next.js 16.5.3 (App Router, `src/` dir), React 19.3.1, TypeScript strict, Tailwind CSS v4, shadcn/ui, lucide-react. npm only (`package-lock.json`).
- Path alias: `@/*` -> `src/*`.
- UI is shadcn `base-nova` style (`components.json`, RSC mode) built on `@base-ui/react`, **not** Radix. Generated primitives live in `src/components/ui/`; add more with `npx shadcn add <name>`.
- `src/lib/utils.ts` only re-exports `cn` from the `cn` package (`export { cn } from "cn"`); some components also import `cn` directly from `"cn"`. Keep this when editing utils/components.
- Real assets live in `public/images and cv/` (note spaces and `and`): `potrait.png` (misspelled), `MirzaCV.pdf`, `bg.jpeg`. Other `public/*.svg` files are unused create-next-app leftovers.
- `README.md` is stock create-next-app boilerplate: its `app/page.tsx` path is stale (real path is `src/app/page.tsx`) and it lists non-npm package managers.

## Commands

- `npm run dev` — dev server on :3000.
- `npm run build` / `npm run start` — production build/serve.
- `npm run lint` — ESLint 10 flat config (`eslint.config.mjs`, Next core-web-vitals + TS). No `--fix` script.
- `npx tsc --noEmit` — typecheck (no `typecheck` script exists).

## Config gotchas

- `next.config.ts` enables `cacheComponents`, `partialPrefetching`, and `reactCompiler`; expect Next 16 semantics (e.g. `LayoutProps<"/">` generated types) rather than older App Router patterns.
- Tailwind v4 is wired through Turbopack via the `@tailwindcss/turbopack` loader on `*.css` in `next.config.ts`; there is no PostCSS config. CSS is imported once in `src/app/layout.tsx` (`globals.css`), which defines shadcn theme tokens and `dark` variant.
- Fonts: `layout.tsx` loads Geist as `--font-geist-sans`/`--font-geist-mono`, but `globals.css` maps `--font-mono` to `--font-geist-mono` and leaves `--font-sans: var(--font-sans)` (self-reference, not `--font-geist-sans`).
- Do not delete the two generated `nextjs-*` blocks above; `next dev` re-adds them.
