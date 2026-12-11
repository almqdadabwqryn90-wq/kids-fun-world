# Kids Fun World v0.7

Offline-first Android mini-game collection wrapped in a native Android WebView.

## Android compatibility
- Minimum Android version: Android 13 (API 33).
- Target Android SDK: API 35.
- Version: 0.7 (versionCode 7).

## Included
- Arabic RTL game hub, landscape fullscreen app.
- Six playable mini-games.
- Offline 3D gallery with 30 bundled GLB models.
- Babylon.js 6.49.0 renderer bundled locally; no runtime internet requirement.
- Touch orbit/zoom controls and model selector.
- Local save data for stars, best score, and pet stats.
- Model credits and license references in MODELS-LICENSES.md.

## Build
GitHub Actions downloads the pinned 3D runtime and the 30 GLB assets, then builds a debug APK. Artifact name: app-debug.apk.

The 3D assets are downloaded at build time and included in the APK, so the installed app can open the model gallery offline.
