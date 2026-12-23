<div align="center">

<img src="../assets/app-banner.svg" alt="Campus Loop App, with Sheynix" width="100%"/>

![Android](https://img.shields.io/badge/Android-7.0+-6d28d9?style=for-the-badge&logo=android&logoColor=white)
![Kotlin](https://img.shields.io/badge/Kotlin-4f46e5?style=for-the-badge&logo=kotlin&logoColor=white)
![FCM](https://img.shields.io/badge/Firebase_Messaging-2563eb?style=for-the-badge&logo=firebase&logoColor=white)

**[Download the APK](app/release/app-release.apk)** · [Project overview](../README.md) · [Web and backend](../CL-web/README.md)

</div>

<p align="center"><img src="../assets/app-start.svg" width="100%" alt="Sheynix says: This is the Android app It shows the Campus Loop website inside a WebView and adds phone features the browser can’t offer as well."/></p>

## Contents

[Overview](#overview) · [Architecture](#architecture) · [Reminders and notifications](#reminders-and-notifications) · [Offline updates](#offline-updates) · [Build and run](#build-and-run) · [Troubleshooting](#troubleshooting)

## Overview

| Item | Value |
|---|---|
| App name | Campus Loop |
| Application ID | `com.study.csehub` |
| Version | 8.0 (code 8) |
| Minimum / target SDK | 24 / 37 |

The website is bundled in the APK and served from `https://appassets.androidplatform.net/assets/`. The interface opens without a network. Features that need Firebase or external services still need a connection.

The app adds native Google sign-in, class and task reminders, push notifications, saving backups to a file, downloading chat documents and updates for the website inside it.

<p align="center"><img src="../assets/divider-glow.svg" width="100%" alt=""/></p>

## Architecture

<p align="center"><img src="../assets/app-arch.svg" width="100%" alt="Sheynix says: Inside the app Kotlin handles alarms, notifications, files and updates. A bridge lets the web page ask for them."/></p>

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','primaryTextColor':'#1e1b4b','secondaryColor':'#dbeafe','tertiaryColor':'#eff6ff','tertiaryTextColor':'#1e1b4b','lineColor':'#6366f1','actorBkg':'#ede9fe','actorBorder':'#7c3aed','actorTextColor':'#1e1b4b','signalColor':'#6366f1','signalTextColor':'#6366f1'}}}%%
flowchart TB
    subgraph App
      W[WebView with website]
      B[AndroidBridge]
      AB[CseAnalyticsBridge]
      R[ReminderScheduler]
      N[Notifications and history]
      C[ChatDocStore]
      U[Update engine]
    end
    W <--> B
    W --> AB
    B --> R
    B --> N
    B --> C
    U --> W
    F[Firebase Cloud Messaging] --> N
    H[Firebase Hosting] --> U
```

### Source files

| File in `app/src/main/java/com/study/csehub/` | Job |
|---|---|
| `MainActivity.kt` | WebView, bridge, links, back button, file and sign-in handling |
| `ReminderScheduler.kt`, `AlarmReceiver.kt`, `BootReceiver.kt` | Alarms and re-arming them |
| `Notifs.kt`, `NotifStore.kt` | Channels and saved history |
| `CseMessagingService.kt`, `Push.kt` | Push messages and topic subscriptions |
| `ChatDocStore.kt` | Verified local copies of chat documents |
| `Cseanalyticsbridge.kt` | Native Firebase Analytics |
| `update/` | Manifest check, download, install and rollback |

### Bridge between web and app

| Purpose | `AndroidBridge` methods |
|---|---|
| Sign-in | `googleSignIn`, `googleSignOut`, `setUid` |
| Reminders | `syncSchedule`, `canExactAlarms`, `openExactAlarmSettings` |
| Notifications | `requestNotifPermission`, `getNotifStatus`, `openNotifSettings`, `setTopics`, `subscribeUserTopic`, `requestFcmToken`, `takePending`, `consumeLaunchRoute` |
| Files | `saveFile`, `chatDoc`, `chatDocState`, `downloadChatFile`, `openChatFile` |
| Info | `getAppVersionCode` |

### Navigation and safety

- App pages stay in the WebView. `http`, `https`, `mailto` and `tel` links open in other apps. Other schemes are blocked.
- Back closes chat overlays and the Sheynix panel before going back a page.
- Cleartext network traffic is disabled.

<p align="center"><img src="../assets/divider-glow.svg" width="100%" alt=""/></p>

## Reminders and notifications

<p align="center"><img src="../assets/app-bell.svg" width="100%" alt="Sheynix says: Never miss a class Reminders are set as Android alarms, so they can ring while the app is closed. Push messages use channels."/></p>

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','primaryTextColor':'#1e1b4b','secondaryColor':'#dbeafe','tertiaryColor':'#eff6ff','tertiaryTextColor':'#1e1b4b','lineColor':'#6366f1','actorBkg':'#ede9fe','actorBorder':'#7c3aed','actorTextColor':'#1e1b4b','signalColor':'#6366f1','signalTextColor':'#6366f1'}}}%%
sequenceDiagram
    participant W as Web page
    participant S as ReminderScheduler
    participant A as Android
    W->>S: syncSchedule with the full list
    S->>A: Set alarms
    A->>S: Alarm fires
    S->>A: Show notification
    Note over S: Weekly classes re-arm themselves
```

- The website decides what to remind you about; Android decides when to wake up.
- Alarms are set again after a reboot, an app update or a change to the exact-alarm permission.
- An alarm that is more than 30 minutes late is not announced.

**Channels:** class periods, tasks, community, academic calendar, LinkLearn, study resources, announcements, important updates, quiz and connections.

**Two kinds of push**

- *Topics* for chat, resources and announcements, following the switches in Settings. Year rooms and section announcements follow your profile. The sender of these is outside this repository.
- *Personal* messages to your device token, such as quiz reminders and team invites, sent by Cloud Functions.

<p align="center"><img src="../assets/divider-glow.svg" width="100%" alt=""/></p>

## Offline updates

<p align="center"><img src="../assets/app-update.svg" width="100%" alt="Sheynix says: Fresh without reinstalling New website versions arrive over the air. Each one is signed and checked, and a broken one is rolled back."/></p>

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','primaryTextColor':'#1e1b4b','secondaryColor':'#dbeafe','tertiaryColor':'#eff6ff','tertiaryTextColor':'#1e1b4b','lineColor':'#6366f1','actorBkg':'#ede9fe','actorBorder':'#7c3aed','actorTextColor':'#1e1b4b','signalColor':'#6366f1','signalTextColor':'#6366f1'}}}%%
flowchart TB
    T[App start, network back, or every 6 hours] --> M[Fetch version.json]
    M --> S{Signature and app version OK?}
    S -->|No| K[Keep current site]
    S -->|Yes| V{Newer version?}
    V -->|No| K
    V -->|Yes| D[Download ZIP, resume if interrupted]
    D --> C[Check SHA-256 and every file]
    C --> I[Atomic install]
    I --> L[Switch at a safe moment]
    L --> H{Page loads?}
    H -->|Yes| OK[Confirm]
    H -->|No| RB[Block version and roll back]
```

| Protection | Detail |
|---|---|
| Signature | ECDSA P-256 with SHA-256; public key in `UpdateConfig.kt` |
| Hosts | HTTPS to `cse-c-hub.web.app` and `cse-c-hub.firebaseapp.com` only |
| Size limits | 150 MB ZIP, 300 MB unpacked, 100 MB per file, 20,000 entries |
| Extraction | Rejects path tricks, duplicates and zip bombs |
| Health check | Page is probed 4 seconds after loading; up to 2 unconfirmed launches |

A new version is used at the next launch, after a long time in the background, or when you tap reload. It is never swapped while you are using the page.

### Publish a release

```bash
cd CL-web
node tools/release/release.mjs build <version>
node tools/release/release.mjs publish <version>
node tools/release/release.mjs verify
node tools/release/release.mjs rollback <version>
```

This updates the website inside the app. Changes to Kotlin code need a new APK.

<p align="center"><img src="../assets/divider-glow.svg" width="100%" alt=""/></p>

## Build and run

<p align="center"><img src="../assets/app-build.svg" width="100%" alt="Sheynix says: Build your own APK Open the CL-app folder in Android Studio, sync Gradle and press Run. I’ll list what to change."/></p>

1. Open `CL-app/` in Android Studio and let Gradle sync.
2. Run on a device or emulator, or build from the terminal:

```bash
./gradlew assembleDebug      # gradlew.bat on Windows
./gradlew testDebugUnitTest
```

The debug APK is written to `app/build/outputs/apk/debug/`.

### Use your own Firebase project

- Replace `app/google-services.json` and add your signing certificate’s SHA-1 in Firebase for Google sign-in.
- Change `BASE_URL` and `ALLOWED_HOSTS` in `update/UpdateConfig.kt`.
- Create your own release key with `node tools/release/release.mjs init --android ../CL-app`, run from `CL-web`.
- Keep the private key and your APK keystore out of Git.

| Permission | Why |
|---|---|
| Internet, network state | Firebase and updates |
| Post notifications | Reminders and push on Android 13+ |
| Exact alarm | On-time reminders |
| Boot completed | Restore alarms after restart |
| Write storage (Android 9 and older) | Save downloads |

<p align="center"><img src="../assets/divider-glow.svg" width="100%" alt=""/></p>

## Troubleshooting

<p align="center"><img src="../assets/app-help.svg" width="100%" alt="Sheynix says: Stuck? Look here Permissions and battery settings cause most surprises. Check these first before changing any code."/></p>

| Problem | Try this |
|---|---|
| No notifications | Allow notifications for the app and check the channel |
| Reminders are late | Allow exact alarms and relax battery optimisation |
| Google sign-in fails in your build | Check the SHA-1 and `google-services.json` |
| Updates never arrive | Check the public key, `minimumAppVersion` and `release.mjs verify` |

## License

[MIT](../LICENSE)
