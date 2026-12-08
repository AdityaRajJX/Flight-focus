# Flight Focus

**Chart a corridor. Stay with the hop.**

A focus ritual that feels like flying: pick two airports, watch a great-circle arc on a living 3D globe, and run a timed session you can actually finish — with optional cabin noise for the cabin door effect.

<p align="center">
  <img src="docs/media/flight-focus-hero.jpg" alt="Flight Focus — planning a hop on the 3D globe" width="920" />
</p>

<p align="center">
  <img src="docs/media/flight-focus-flying.jpg" alt="Flight Focus — minimised in-flight chrome over the globe" width="920" />
</p>

> Demo frames above are product mockups for README presence. Capture live screenshots from your build and drop them over these files when you publish.

---

## Why it feels different

- **Globe-first journey** — Three.js Earth with Blue Marble textures, dark-theme city lights, atmosphere limb, headed plane, and a soft contrail while you fly
- **Minimised flying chrome** — after Fly, controls collapse to route + timer + Pause/Stop so the hop stays primary; Details expands stats
- **Focus lengths that finish** — 25 / 50 / 90 minutes, plus **Route** (actual flight / block time for the pair)
- **~762 major airports** across 235 countries — ranked search, favorites, recents, worldwide finder
- **Landed beat** — soft chime, Arrived panel, live-region announcement
- **Soft resume** — refresh mid-flight and pick the session back up
- **Dawn corridor craft** — Syne + Figtree, mist/ink atmosphere, copper accent — not a default dashboard

## Quick start

```bash
npm install
npm run dev
```

Open the local Vite URL. Chart a hop (default Dulles → Heathrow), pick a focus length, press **Fly**. Space pauses. Drag the globe to orbit; scroll to zoom.

```bash
npm run build
npm run lint
npm run preview
```

## Features

| Area | Detail |
| --- | --- |
| Stage | Lazy-loaded Three.js `FocusGlobe` (Leaflet/OSM 2D kept as unmounted fallback) |
| Airports | ICAO / city / name / country ranking · favorites · recent routes |
| Duration | Presets + Route scale · persisted |
| Session | Pause / Stop · wall-clock timer · soft local persistence · landed chime |
| Atmosphere | Cabin noise (Web Audio) · Auto / Light / Dark theme |
| A11y | Skip link · live regions · radiogroup keyboard · Space pause · reduced-motion |

## Stack

React 18 · TypeScript · Vite 5 · Three.js · Leaflet (fallback) · Web Audio API · Capacitor 6 (Android) · PWA shell

## Airport data

Major hubs / international / primary city airports — not every airstrip.

- Module: `src/data/airports.ts`
- Regenerator: `node scripts/build-airports.mjs [path-to-csv]`

## PWA & Android

- **PWA** — `public/manifest.webmanifest`, icons, offline-shell service worker (`public/sw.js`)
- **Privacy** — `public/privacy.html` (localStorage only; no backend)
- **Android** — Capacitor app id `com.flightfocus.app`

```bash
npm run cap:sync   # build web + sync into android/
npm run cap:open   # Android Studio
```

Release AAB / keystore steps: [`docs/android-release.md`](./docs/android-release.md)  
Play Store owner checklist: [`docs/play-store-checklist.md`](./docs/play-store-checklist.md)

## Attribution

- **Earth textures** — Blue Marble / topology / night-lights samples via [three-globe](https://github.com/vasturiano/three-globe) examples on jsDelivr (NASA Black Marble–style emissive on dark theme only; procedural fallback if the CDN is unreachable)
- **Map fallback** — © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors when the Leaflet module is mounted
- **Fonts** — [Syne](https://fonts.google.com/specimen/Syne) & [Figtree](https://fonts.google.com/specimen/Figtree) via Google Fonts
- **Plane model** — `public/models/plane.glb` (confirm author license/attribution before a public store listing)

## Deploy (GitHub Pages)

1. Create a public GitHub repo and push this tree (see below).
2. Set the Vite base for project pages:

```bash
# PowerShell
$env:VITE_BASE="/<your-repo-name>/"
npm run build
```

3. Publish the `dist/` folder with [GitHub Pages](https://pages.github.com/) (Actions `peaceiris/actions-gh-pages`, or Settings → Pages → Deploy from branch / GitHub Actions).
4. For a custom domain or user site (`username.github.io`), leave `VITE_BASE` as `/`.

No secrets are required — the app is fully client-side.

## Push to GitHub

This checkout ships with a local `git` history ready. Create an empty repo on GitHub (no README), then:

```bash
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

Do **not** force-push unless you intend to rewrite history.

## License

[MIT](./LICENSE) — contributions welcome; see [CONTRIBUTING.md](./CONTRIBUTING.md).

## Source map

| Path | Role |
| --- | --- |
| `src/App.tsx` | Composition shell |
| `src/components/FocusGlobe.tsx` | 3D globe journey |
| `src/components/FocusMap.tsx` | Leaflet/OSM 2D fallback (unmounted) |
| `src/components/FlightPanel.tsx` | Route / duration / fly UI |
| `src/hooks/useFlightSession.ts` | Timer, pause, landed, persistence |
| `src/hooks/useCabinAudio.ts` | Cabin noise + landed chime |
| `src/data/airports.ts` | Airport catalog |
| `docs/media/` | README demo frames |
