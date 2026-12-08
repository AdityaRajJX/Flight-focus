# Flight Focus — Play Store checklist

See the Project store copy for the living checklist (also mirrored here for the repo).

**App id:** `com.flightfocus.app`  
**Release how-to:** [`android-release.md`](./android-release.md)  
**Privacy page:** `/privacy.html` (source: `public/privacy.html`)

## Done

- PWA manifest, icons, offline-shell service worker
- Capacitor 6 Android project with branded icon/splash/status colors
- Portrait + landscape (`fullUser`)
- No signing keys in git — generate keystore per `android-release.md`
- Mobile/visual polish + globe performance caps

## Owner remaining

1. Play Console account + create app with package `com.flightfocus.app`
2. Generate upload keystore; enable Play App Signing; build `bundleRelease` AAB
3. Host privacy policy over HTTPS (`privacy.html`)
4. Data safety form, content rating, screenshots, feature graphic
5. Paste store listing copy (title / short / full) from Project `docs/play-store-checklist.md`
6. Confirm plane.glb model license attribution before launch

## Draft listing (short)

**Title:** Flight Focus  
**Short:** Chart a globe hop. Fly a focus timer you can actually finish.  
**Full:** see Project store `docs/play-store-checklist.md`
