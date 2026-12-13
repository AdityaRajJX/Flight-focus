# Flight Focus

**Chart a corridor. Stay with the hop.**

A focus timer that feels like flying: pick two airports, watch a great-circle arc on a living 3D globe, and run a timed session you can actually finish — with optional cabin noise for the cabin-door effect.

<p align="center">
  <img src="docs/media/flight-focus-hero.jpg" alt="Flight Focus — planning a hop on the 3D globe" width="920" />
</p>

<p align="center">
  <img src="docs/media/flight-focus-flying.jpg" alt="Flight Focus — minimised in-flight chrome over the globe" width="920" />
</p>

## Features

- **3D globe journey** — Three.js Earth with Blue Marble textures, atmosphere, headed plane, and a soft contrail while you fly
- **Real flight times on Route** — duration presets of 25 / 50 / 90 minutes, plus **Route**, which uses typical scheduled block times for known city pairs (or a distance-based estimate otherwise)
- **762 major airports** across 235 countries — ranked search, favorites, recents, and a worldwide finder
- **Dark city lights** — NASA Black Marble–style night lights on the dark theme
- **Focus presets that finish** — short hops through long haul, plus the full Route sector when you want the real block time
- **PWA & mobile-ready** — installable web app shell, offline-friendly service worker, and Capacitor Android packaging

Also included: minimised flying chrome (route + timer + Pause/Stop), a soft landed chime, and session resume after a mid-flight refresh.

## How to use

1. Open the app (local build or hosted deploy).
2. Choose **from** and **to** airports (default corridor: Dulles → Heathrow).
3. Pick a focus length — **25m**, **50m**, **90m**, or **Route** (actual flight / block time for the pair).
4. Press **Fly**. The globe tracks the hop; controls collapse so the corridor stays primary.
5. **Space** pauses. Drag to orbit the globe; scroll to zoom. **Stop** ends the session; landing plays a soft chime.

Favorites and recent routes are saved in the browser for the next hop.

## Quick start

Requires Node.js 18+ (20 LTS recommended).

```bash
npm install
npm run dev
```

Open the local Vite URL shown in the terminal.

```bash
npm run build    # production build → dist/
npm run preview  # serve the production build
npm run lint     # ESLint
```

## Tech stack

React 18 · TypeScript · Vite 5 · Three.js · Leaflet (2D fallback, unmounted by default) · Web Audio API · Capacitor 6 (Android) · PWA shell (`public/manifest.webmanifest`, `public/sw.js`)

## Credits

- **Earth textures** — Blue Marble / topology / night-lights samples via [three-globe](https://github.com/vasturiano/three-globe) examples on jsDelivr (NASA Black Marble–style emissive on dark theme; procedural fallback if the CDN is unreachable)
- **Map fallback** — © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors when the Leaflet module is mounted
- **Fonts** — [Syne](https://fonts.google.com/specimen/Syne) & [Figtree](https://fonts.google.com/specimen/Figtree) via Google Fonts
- **Plane model** — custom GLB airliner at `public/models/plane.glb`

## Android

Optional native shell via Capacitor (`com.flightfocus.app`). Maintainers: see [docs/android-release.md](./docs/android-release.md) for AAB / signing, and [docs/play-store-checklist.md](./docs/play-store-checklist.md) for Play Console steps. Deploy and other maintainer notes: [docs/deploy.md](./docs/deploy.md).

## License

[MIT](./LICENSE). Contributions welcome — see [CONTRIBUTING.md](./CONTRIBUTING.md).
