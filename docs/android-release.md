# Android release AAB (Flight Focus)

App id: `com.flightfocus.app`  
Stack: Vite web build → Capacitor 6 → Android Studio / Gradle

## One-time machine setup

1. Install [Android Studio](https://developer.android.com/studio) (includes Android SDK + platform tools).
2. Open SDK Manager and install a recent Android SDK Platform + Build-Tools.
3. Set `ANDROID_HOME` (or `ANDROID_SDK_ROOT`) to the SDK path, e.g.  
   `C:\Users\<you>\AppData\Local\Android\Sdk`
4. Use Node **18.18+** (20 LTS recommended). Capacitor 6 works on Node 18; avoid committing secrets.

## Generate a release keystore (do this once; back it up)

**Do not commit the `.jks` / `.keystore` or passwords.**

```powershell
cd c:\AdiWoops\Codes\2025CODING\flight-focus
keytool -genkey -v -keystore "$env:USERPROFILE\flight-focus-upload.jks" -alias flightfocus -keyalg RSA -keysize 2048 -validity 10000
```

Create `android/key.properties` (gitignored) next to the app module:

```properties
storePassword=YOUR_STORE_PASSWORD
keyPassword=YOUR_KEY_PASSWORD
keyAlias=flightfocus
storeFile=C:\\Users\\<you>\\flight-focus-upload.jks
```

Wire signing in `android/app/build.gradle` (owner edit — keep credentials out of git):

```gradle
def keystorePropertiesFile = rootProject.file("key.properties")
def keystoreProperties = new Properties()
if (keystorePropertiesFile.exists()) {
    keystoreProperties.load(new FileInputStream(keystorePropertiesFile))
}

android {
    // ...existing config...
    signingConfigs {
        release {
            if (keystorePropertiesFile.exists()) {
                keyAlias keystoreProperties['keyAlias']
                keyPassword keystoreProperties['keyPassword']
                storeFile file(keystoreProperties['storeFile'])
                storePassword keystoreProperties['storePassword']
            }
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled false
            proguardFiles getDefaultProguardFile('proguard-android.txt'), 'proguard-rules.pro'
        }
    }
}
```

## Build sync + release AAB

```powershell
cd c:\AdiWoops\Codes\2025CODING\flight-focus
npm install
npm run cap:sync
# Opens Android Studio (optional)
npm run cap:open
```

From the project root (with SDK installed):

```powershell
cd android
.\gradlew.bat bundleRelease
```

Output AAB (typical path):

`android\app\build\outputs\bundle\release\app-release.aab`

Upload that file in Play Console → Production / Internal testing.

## Debug APK (sanity check)

```powershell
cd android
.\gradlew.bat assembleDebug
```

APK: `android\app\build\outputs\apk\debug\app-debug.apk`

## Orientation & chrome

- Manifest uses `android:screenOrientation="fullUser"` — portrait and landscape allowed; system rotation respected.
- Status bar / splash colors: night ink `#0b1118`, accent copper `#e8a35a`.
- Theme colors also live in `capacitor.config.ts` + `public/manifest.webmanifest`.

## Privacy policy URL

Ship `public/privacy.html` with the web build (also at `/privacy.html` after deploy).  
Play Console needs a **public HTTPS URL** — host the built site (GitHub Pages, Netlify, etc.) and paste `https://<your-host>/privacy.html`.
