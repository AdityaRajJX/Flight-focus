# Deploy & maintainer notes

Owner-facing steps for publishing Flight Focus. End users should see the [README](../README.md) instead.

## GitHub Pages

The app is fully client-side; no backend secrets are required.

1. Ensure the repo is on GitHub (this project’s remote is typically `origin`).
2. For a **project site** (`https://<user>.github.io/<repo>/`), set the Vite base before building:

```bash
# PowerShell
$env:VITE_BASE="/<your-repo-name>/"
npm run build
```

```bash
# bash
VITE_BASE="/<your-repo-name>/" npm run build
```

3. Publish the `dist/` folder with [GitHub Pages](https://pages.github.com/) (for example Actions with `peaceiris/actions-gh-pages`, or Settings → Pages → Deploy from a branch / GitHub Actions).
4. For a custom domain or user site (`username.github.io`), leave `VITE_BASE` as `/` (the default).

## Pushing from a fresh clone

```bash
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

Do not force-push unless you intend to rewrite history.

## Android / Play Store

- Release AAB and keystore: [android-release.md](./android-release.md)
- Play Console checklist: [play-store-checklist.md](./play-store-checklist.md)

## Airport catalog regeneration

Major hubs only (not every airstrip). Source module: `src/data/airports.ts`.

```bash
node scripts/build-airports.mjs [path-to-csv]
```

## Source map (for contributors)

| Path | Role |
| --- | --- |
| `src/App.tsx` | Composition shell |
| `src/components/FocusGlobe.tsx` | 3D globe journey |
| `src/components/FocusMap.tsx` | Leaflet/OSM 2D fallback (unmounted by default) |
| `src/components/FlightPanel.tsx` | Route / duration / fly UI |
| `src/hooks/useFlightSession.ts` | Timer, pause, landed, persistence |
| `src/hooks/useCabinAudio.ts` | Cabin noise + landed chime |
| `src/data/airports.ts` | Airport catalog |
| `docs/media/` | README demo frames |
