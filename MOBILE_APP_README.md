# UGASHOPA Android & iOS app wrapper

This package keeps the existing UGASHOPA React/Vite website UI and functionality intact.
The native apps load the production web build from `dist/` through Capacitor; no redesign
or product/catalog changes have been made.

## App identity
- App name: UGASHOPA
- Android/iOS bundle identifier: `com.ugashopa.marketplace`
- App icon source: `resources/icon.png` (the supplied UGASHOPA star logo)
- Splash artwork source: `resources/splash.png`

## Prepare native projects
Requires Node.js/npm and network access to install dependencies.

```bash
npm install
npm install @capacitor/android@^7.4.3 @capacitor/ios@^7.4.3
npm run build
npx cap add android
npx cap add ios
npx cap sync
```

## Android
Open Android Studio:
```bash
npx cap open android
```
In Android Studio, build a signed APK for direct installation or a signed AAB for Google Play.
Use `resources/icon.png` as the launcher icon source if Android Studio asks for icon assets.
A Windows, macOS, or Linux machine with Android Studio/SDK can build Android.

## iOS
Open on a Mac with Xcode:
```bash
npx cap open ios
```
Configure signing/team in Xcode, then archive and submit through App Store Connect.
Apple requires macOS/Xcode and an Apple Developer account for distribution.

## Important
The Android and iOS platform folders are generated locally by Capacitor because this
environment does not include Android SDK or Xcode. The website source and app wrapper
configuration are included here. The original site UI files have been preserved.

## Build APK automatically with GitHub Actions
1. Upload this project to a GitHub repository.
2. Open the repository's **Actions** tab.
3. Select **Build UGASHOPA Android APK** and press **Run workflow**.
4. When the workflow finishes, open its run and download the `UGASHOPA-debug-apk` artifact.
