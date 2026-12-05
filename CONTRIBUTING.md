# Contributing to Flight Focus

Thanks for helping keep the ritual sharp.

## Setup

```bash
npm install
npm run dev
```

## Before you open a PR

1. Keep the product loop intact: pick airports → globe corridor → focus timer → land.
2. Prefer small, focused changes over drive-by refactors.
3. Respect `prefers-reduced-motion` for any new motion.
4. Run checks:

```bash
npm run lint
npm run build
```

## Style notes

- Visual direction is **dawn corridor** (mist/ink + copper accent). Avoid purple-on-white themes, cream+terracotta serif looks, and dense dashboard chrome.
- Microcopy lives in `src/lib/copy.ts` — keep tone calm and concrete.
- Airport catalog is generated (`scripts/build-airports.mjs`); edit the generator rather than hand-editing thousands of rows unless you must.

## Issues & PRs

- Describe the user-facing change and how you verified it.
- Screenshots or a short GIF help for UI work.
- Do not commit secrets, `.env` files, or personal `localStorage` dumps.
