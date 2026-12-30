# Ragyard

A mobile 3D game packaged for Android with Capacitor and Three.js.

## Project status

The Android build workflow is configured. Add the original game page at `www/index.html` to complete the source project.

## Build APK on GitHub

1. Upload the original game file to `www/index.html`.
2. Open the repository's **Actions** tab.
3. Select **Build Ragyard APK** and choose **Run workflow**.
4. When the run finishes, open its summary and download the `Ragyard-APK` artifact.

The workflow installs the dependencies, bundles Three.js locally, prepares the Capacitor Android project, and builds a debug APK.

## App details

- App name: Ragyard
- Android application ID: `com.izzat.ragyard`
- Orientation: landscape
- Framework: Capacitor 7
- 3D library: Three.js 0.128.0
- not support in android low end
  
