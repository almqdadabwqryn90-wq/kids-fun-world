# Kids Fun World v0.6

Offline-first Android mini-game collection wrapped in a native Android WebView.

## Android compatibility
- Minimum Android version: Android 13 (API 33).
- Target Android SDK: API 35.
- Application ID: `com.kidsfunworld`.
- Version: `0.6` (versionCode 6).

## Included
- Arabic RTL game hub, landscape fullscreen app.
- Six playable mini-games: Fruit Slice, Garden Runner, Animal Memory, Shape Puzzle, Bubble Pop, and Pet Care.
- Local save data for stars, best score, and pet stats.
- Local HTML/CSS/JavaScript assets; no remote runtime dependency.
- External navigation blocked by the WebView wrapper.

## Build
GitHub Actions builds a debug APK on pushes to `main` and manual workflow dispatch.
Artifact name: `app-debug.apk`

This version uses lightweight 2D graphics. The planned 30 GLB models and downloaded 3D assets are not bundled yet.
