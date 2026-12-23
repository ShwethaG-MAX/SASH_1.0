<div align="center">

<img src="assets/sheynix-banner.svg" alt="Campus Loop, your all-in-one study companion, with Sheynix" width="100%"/>

[![License: MIT](https://img.shields.io/badge/License-MIT-7c3aed?style=for-the-badge)](LICENSE)
[![Web](https://img.shields.io/badge/Web-Firebase%20Hosting-6d28d9?style=for-the-badge&logo=firebase&logoColor=white)](https://cse-c-hub.web.app)
[![Android](https://img.shields.io/badge/Android-Kotlin-4f46e5?style=for-the-badge&logo=android&logoColor=white)](CL-app)
[![Node](https://img.shields.io/badge/Node-22-2563eb?style=for-the-badge&logo=nodedotjs&logoColor=white)](CL-web)

**[🌐 Web app](https://cse-c-hub.web.app)** · **[📱 Android](CL-app)** · **[🧩 Web and backend](CL-web)** · **[🐛 Report a bug](https://github.com/ShwethaG-MAX/SASH_1.0/issues)**

</div>

<p align="center"><img src="assets/guide-welcome.svg" width="100%" alt="Sheynix says: Hello, I’m your guide! Campus Loop keeps classes, study material, contests and people in one place. Scroll along and I’ll show you around."/></p>

## Contents

- [What is Campus Loop?](#what-is-campus-loop)
- [Features](#features)
- [Accounts and roles](#accounts-and-roles)
- [How it works](#how-it-works)
- [Repository layout](#repository-layout)
- [Backend reference](#backend-reference)
- [Getting started](#getting-started)
- [Testing](#testing)
- [Deployment and releases](#deployment-and-releases)
- [Security](#security)
- [Known gaps](#known-gaps)

## What is Campus Loop?

Campus Loop brings student life into one place: the study tools you need to stay on track, and the people, teams and opportunities you need to grow beyond the classroom.

| Part | What it is | Folder |
|---|---|---|
| **Web app** | Single-page app in `public/index.html`, served by Firebase Hosting | [`CL-web/`](CL-web) |
| **Android app** | Kotlin WebView shell that runs the site from local assets and updates it over the air | [`CL-app/`](CL-app) |
| **Backend** | Seven Cloud Functions codebases, Firestore and Storage rules, indexes | [`CL-web/`](CL-web) |

<p align="center"><img src="assets/divider-glow.svg" width="100%" alt=""/></p>

## Features

<p align="center"><img src="assets/guide-campus.svg" width="100%" alt="Sheynix says: Campus is your study desk. Check your timetable and attendance, open notes, take the Daily Quiz or a test, and chat with classmates."/></p>

The app has three top-level sections: **Campus**, **Home** and **Connect**.

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','primaryTextColor':'#1e1b4b','secondaryColor':'#dbeafe','tertiaryColor':'#eff6ff','tertiaryTextColor':'#1e1b4b','lineColor':'#6366f1','actorBkg':'#ede9fe','actorBorder':'#7c3aed','actorTextColor':'#1e1b4b','signalColor':'#6366f1','signalTextColor':'#6366f1','clusterBkg':'#eef2ff','clusterBorder':'#818cf8'}}}%%
flowchart LR
    A([Campus Loop]) --> C[Campus]
    A --> H[Home]
    A --> N[Connect]
    C --> C1[Schedule]
    C --> C2[Study Materials]
    C --> C3[Contests]
    C --> C4[Community]
    H --> H1[Next classes]
    H --> H2[Sheynix]
    H --> H3[Upcoming events]
    N --> N1[People]
    N --> N2[Teams]
    N --> N3[Events]
    N --> N4[Articles]
```

### Campus

**Schedule**
- Timetable, academic event calendar, tasks with a personal calendar and daily notes.
- Attendance tracker with per-subject stats, previous attendance, extra and substitute classes, and settings.
- Class reminders on Android.

**Study Materials**
- Subject cards, browse all resources, favourites, recently accessed and important notes.
- First-year P-cycle and C-cycle switch, and branch and section aware second-year content.
- Staff tools to add and edit resources.

**Contests**
- **Daily Quiz:** year-specific, manual or AI-assisted, with answer review, history and results.
- **Tests:** an admin uploads a PDF or DOCX paper, reviews the extracted questions and publishes. Each student gets one server-timed attempt.
- **Leaderboards and XP:** quiz, test and overall boards. XP is calculated on the server.

**Community**
- Common Chat for everyone, plus private First Year and Second Year communities.
- Exam Q&A, upcoming exams and LinkLearn resource sharing.
- Replies, reactions, typing indicators, media attachments and view-once media.
- Reporting, warnings, restrictions and a moderation log.

### Home

<p align="center"><img src="assets/guide-home.svg" width="100%" alt="Sheynix says: Home shows what’s next. Your next class, coming events, announcements and XP are all here. You can chat with me here too!"/></p>

- Next classes, upcoming events, announcements and total XP.
- **Sheynix**, a study companion chat with three looks (Default, Blaze, Aqua). The looks recolour Sheynix only. Light and dark mode apply to the whole site.

### Connect

<p align="center"><img src="assets/guide-connect.svg" width="100%" alt="Sheynix says: Connect with people. Find students, build a team, discover hackathons and read tech news. Good teams start with a hello."/></p>

**People**
- Unique usernames and public profiles with photo, cover, skills, interests, projects, education and experience.
- Connection requests, suggestions and mutual connections (see [Known gaps](#known-gaps)).

**Teams**
- Create teams, send join requests or invites, assign roles, transfer leadership or leave.
- Optional WhatsApp group link and contact details.
- Register a team for an event, plan it with shared checklists, links and notes, and record results.

**Events**
- Hackathons, workshops, webinars, fests and conferences from a live event feed, plus listings managed by the admin.
- Bookmarks, details and registration links.

**Articles**
- Tech news from DEV.to, Hacker News and NewsData.io, with interest filters, bookmarks and moderated anonymous comments.

<p align="center"><img src="assets/divider-glow.svg" width="100%" alt=""/></p>

## Accounts and roles

<p align="center"><img src="assets/guide-roles.svg" width="100%" alt="Sheynix says: Who are you today? Students, guests, CRs and admins each get their own tools. Guests can upgrade later and keep their progress."/></p>

| Role | Sign-in | Access |
|---|---|---|
| **Student** | Email or Google | Full student features, with sync across devices |
| **Guest** | Anonymous | Try the app without an account. Progress is not synced |
| **CR** | CR account | Announcements and class resource management |
| **Admin** | Account with the `owner` custom claim | Quizzes, tests, moderation, hackathons, resources |

- A guest who registers by email or links Google keeps the same account and progress.
- Only the main admin can grant or revoke admin access for other accounts.
- Students can delete their account; the server removes the associated data.
- Attendance, tasks, notes, favourites, saved events and preferences sync under `userData/{uid}`.

<p align="center"><img src="assets/divider-glow.svg" width="100%" alt=""/></p>

## How it works

<p align="center"><img src="assets/guide-how.svg" width="100%" alt="Sheynix says: Peek under the hood. These maps follow you from sign-in to quizzes, tests, teams and app updates. Read the arrows like a trail."/></p>

### Architecture

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','primaryTextColor':'#1e1b4b','secondaryColor':'#dbeafe','tertiaryColor':'#eff6ff','tertiaryTextColor':'#1e1b4b','lineColor':'#6366f1','actorBkg':'#ede9fe','actorBorder':'#7c3aed','actorTextColor':'#1e1b4b','signalColor':'#6366f1','signalTextColor':'#6366f1','clusterBkg':'#eef2ff','clusterBorder':'#818cf8'}}}%%
flowchart TB
    subgraph Clients
      W["Web app: public/index.html"]
      A["Android shell: WebView + native bridges"]
    end
    subgraph Firebase
      AU[Auth]
      FS[(Firestore)]
      ST[(Storage)]
      HO[Hosting]
      CF["Cloud Functions, asia-south1"]
      FCM[Cloud Messaging]
    end
    W --> AU
    W --> FS
    W --> ST
    W --> CF
    CF --> FS
    CF --> FCM
    FCM --> A
    HO --> W
    A -->|version.json and release ZIP| HO
    W --> SH["Sheynix worker (Cloudflare)"]
    W --> EV["Event feed servers"]
    CF --> NEWS["DEV.to, Hacker News, NewsData.io"]
    CF --> AI["Optional AI provider"]
```

The Sheynix worker and the event feed servers are external services. Their source is not in this repository.

### Student journey

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','primaryTextColor':'#1e1b4b','secondaryColor':'#dbeafe','tertiaryColor':'#eff6ff','tertiaryTextColor':'#1e1b4b','lineColor':'#6366f1','actorBkg':'#ede9fe','actorBorder':'#7c3aed','actorTextColor':'#1e1b4b','signalColor':'#6366f1','signalTextColor':'#6366f1','clusterBkg':'#eef2ff','clusterBorder':'#818cf8'}}}%%
flowchart LR
    L[Open app] --> R{Who are you?}
    R -->|Student| M{Sign-in method}
    R -->|CR| CR[CR login]
    R -->|Admin| AD[Admin login]
    M -->|Email or Google| P{Profile complete?}
    M -->|Guest| G[Explore as guest]
    P -->|No| O[Onboarding: name, year, branch, section]
    P -->|Yes| S[Home]
    O --> S
    G -->|Upgrade later| P
```

### Daily Quiz schedule (IST)

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','primaryTextColor':'#1e1b4b','secondaryColor':'#dbeafe','tertiaryColor':'#eff6ff','tertiaryTextColor':'#1e1b4b','lineColor':'#6366f1','actorBkg':'#ede9fe','actorBorder':'#7c3aed','actorTextColor':'#1e1b4b','signalColor':'#6366f1','signalTextColor':'#6366f1','clusterBkg':'#eef2ff','clusterBorder':'#818cf8'}}}%%
flowchart LR
    A["00:00 rollover"] --> B["Hourly at :15, ensure quiz exists"]
    C["08:00 results notification"]
    D["18:00 reminder"]
    E["21:30 last call"]
```

### Test lifecycle

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','primaryTextColor':'#1e1b4b','secondaryColor':'#dbeafe','tertiaryColor':'#eff6ff','tertiaryTextColor':'#1e1b4b','lineColor':'#6366f1','actorBkg':'#ede9fe','actorBorder':'#7c3aed','actorTextColor':'#1e1b4b','signalColor':'#6366f1','signalTextColor':'#6366f1','clusterBkg':'#eef2ff','clusterBorder':'#818cf8'}}}%%
flowchart LR
    U[Admin uploads PDF or DOCX] --> X[Extract questions: AI or rule-based]
    X --> R[Admin reviews]
    R --> P[Publish]
    P --> S[Student starts, server timer]
    S --> Q[Submit, server scores]
    Q --> L[Results, XP, leaderboards]
```

### Team joining

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','primaryTextColor':'#1e1b4b','secondaryColor':'#dbeafe','tertiaryColor':'#eff6ff','tertiaryTextColor':'#1e1b4b','lineColor':'#6366f1','actorBkg':'#ede9fe','actorBorder':'#7c3aed','actorTextColor':'#1e1b4b','signalColor':'#6366f1','signalTextColor':'#6366f1','clusterBkg':'#eef2ff','clusterBorder':'#818cf8'}}}%%
sequenceDiagram
    participant S as Student
    participant F as Cloud Function
    participant DB as Firestore
    participant L as Team leader
    S->>F: teamRequestSend
    F->>DB: Check capacity and limits, save request
    DB-->>L: Notification
    L->>F: teamRequestDecide
    F->>DB: Update members in a transaction
    DB-->>S: Notification
```

### Android offline updates

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','primaryTextColor':'#1e1b4b','secondaryColor':'#dbeafe','tertiaryColor':'#eff6ff','tertiaryTextColor':'#1e1b4b','lineColor':'#6366f1','actorBkg':'#ede9fe','actorBorder':'#7c3aed','actorTextColor':'#1e1b4b','signalColor':'#6366f1','signalTextColor':'#6366f1','clusterBkg':'#eef2ff','clusterBorder':'#818cf8'}}}%%
flowchart LR
    C[Check version.json] --> V{Signature valid?}
    V -->|No| K[Keep current version]
    V -->|Yes| D[Download ZIP, verify hashes]
    D --> I[Atomic install]
    I --> H{Healthy?}
    H -->|No| RB[Roll back]
    H -->|Yes| N[Use new version]
```

<p align="center"><img src="assets/divider-glow.svg" width="100%" alt=""/></p>

## Repository layout

<p align="center"><img src="assets/guide-code.svg" width="100%" alt="Sheynix says: Where does the code live? CL-web holds the website and backend. CL-app holds the Android app. Open a section below to explore."/></p>

<details>
<summary><b>Show the folder tree</b></summary>

```text
SASH_1.0/
├── .github/workflows/        CI and Firebase deploy
├── assets/                   README banners
├── CL-web/
│   ├── public/               index.html, version.json, app-releases/, docs/
│   ├── functions-account/    account deletion, admin access
│   ├── functions-community/  chat reports and moderation
│   ├── functions-discover/   articles and comments
│   ├── functions-quiz/       Daily Quiz and notifications
│   ├── functions-syllabus/   XP summary
│   ├── functions-teams/      teams, invites, reminders, push
│   ├── functions-test/       paper upload, attempts, scoring
│   ├── scripts/              checks, back-fills, account tests
│   ├── tests-quiz-year/      year-filtering regression tests
│   ├── tools/                release tool and material importers
│   ├── firestore.rules
│   ├── firestore.indexes.json
│   └── storage.rules
└── CL-app/
    └── app/src/main/
        ├── java/com/study/csehub/          activity, reminders, push, bridges
        ├── java/com/study/csehub/update/   offline update engine
        └── assets/                         bundled site and Firebase SDK
```

</details>

## Backend reference

<details>
<summary><b>Show all backend functions</b></summary>

| Codebase | Functions | Scheduled or triggered |
|---|---|---|
| `quiz` | `quizGetToday`, `quizStart`, `quizSubmit`, `quizReview`, `quizMyStats`, `quizAdmin*` | Rollover, hourly check, reminders, results |
| `test` | `testExtract`, `testSetStatus`, `testDelete`, `testResetAttempt`, `testStart`, `testSubmit`, `testMyResult` | None |
| `syllabus` | `xpGetSummary` | None |
| `community` | `chatReport`, `chatModerate` | None |
| `discover` | `discoverRefresh`, comment and moderation calls | 05:30 IST daily and every 6 hours |
| `teams` | team, request, invite and member calls, `peerFollowers` | Deadline reminders every 6 hours, push on new team notification |
| `account` | `accountDelete`, `adminGrant`, `adminRevoke`, `adminList` | None |

</details>

More detail: [API contract](CL-web/API-CONTRACT.md) and [accounts and sync](CL-web/ACCOUNTS-SYNC.md). Parts of these notes are older than the code, so trust the code where they differ.


<p align="center"><img src="assets/divider-glow.svg" width="100%" alt=""/></p>

## Getting started

<p align="center"><img src="assets/guide-start.svg" width="100%" alt="Sheynix says: Let’s set it up! Clone the repo, install the packages, add your own Firebase project and you’re ready to build."/></p>

**You need:** Node.js 22, the Firebase CLI, and Android Studio for the app.

```bash
git clone https://github.com/ShwethaG-MAX/SASH_1.0.git
cd SASH_1.0/CL-web
for d in functions-*/; do (cd "$d" && npm ci); done
```

### Use your own Firebase project

1. Enable Authentication (Email/Password, Google, Anonymous), Firestore, Storage, Hosting, Functions and Cloud Messaging. Scheduled functions and secrets need the Blaze plan.
2. Update `.firebaserc`, the web config in `public/index.html`, `google-services.json` in `CL-app/app/`, and `BASE_URL` in `UpdateConfig.kt`.
3. Set the secrets:

```bash
firebase functions:secrets:set QUIZ_AI_API_KEY
firebase functions:secrets:set NEWSDATA_API_KEY
```

4. To run without the live event feed, clear the `campusloop-api` and `campusloop-feeds` meta tags in `index.html`.

### Run the web app locally

```bash
firebase emulators:start --only hosting
```

This serves the local page, but the page still talks to the configured live Firebase project.

### Build the Android app

```bash
cd CL-app
./gradlew assembleDebug
```

Minimum Android SDK is 24 (Android 7.0). See [CL-app/README.md](CL-app/README.md).

<p align="center"><img src="assets/divider-glow.svg" width="100%" alt=""/></p>

## Testing

<p align="center"><img src="assets/guide-ship.svg" width="100%" alt="Sheynix says: Test first, then ship. Run the tests, push to main, and send Android updates with a signed release."/></p>

```bash
cd CL-web
for d in account community discover syllabus teams test; do (cd functions-$d && npm test); done
(cd functions-quiz && node test-notify.js)
(cd tests-quiz-year && npm install && npm test)
bash scripts/check-all.sh
```

These tests use in-memory stand-ins. They do not exercise real Firestore rules, sign-in or a real Android device.

## Deployment and releases

### CI/CD

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','primaryTextColor':'#1e1b4b','secondaryColor':'#dbeafe','tertiaryColor':'#eff6ff','tertiaryTextColor':'#1e1b4b','lineColor':'#6366f1','actorBkg':'#ede9fe','actorBorder':'#7c3aed','actorTextColor':'#1e1b4b','signalColor':'#6366f1','signalTextColor':'#6366f1','clusterBkg':'#eef2ff','clusterBorder':'#818cf8'}}}%%
flowchart LR
    PR[Pull request] --> T[Checks and tests]
    M[Push to main or manual run] --> T
    T -->|pass, not a PR| D[Deploy hosting, rules, indexes, storage, functions]
```

The workflow needs the repository secret `FIREBASE_SERVICE_ACCOUNT_CSE_C_HUB`.

### Manual deploy

```bash
cd CL-web
firebase deploy --only firestore,storage
firebase deploy --only functions
firebase deploy --only hosting
```

### Android over-the-air release

```bash
cd CL-web
node tools/release/release.mjs init --android ../CL-app   # once
node tools/release/release.mjs build <version>
node tools/release/release.mjs publish <version>
node tools/release/release.mjs verify
node tools/release/release.mjs rollback <version>
```

Releases are stored in `public/app-releases/` and described by the signed `public/version.json`.

## Tech stack

| Layer | Technology |
|---|---|
| Front end | HTML, CSS, vanilla JavaScript, Firebase JS SDK 10.14.1 (compat) |
| Backend | Cloud Functions on Node.js 22, Firestore, Auth, Storage, Hosting, Cloud Messaging, Cloud Scheduler |
| Android | Kotlin, WebView, WorkManager, AlarmManager, Credential Manager, FCM |
| CI/CD | GitHub Actions |

<p align="center"><img src="assets/divider-glow.svg" width="100%" alt=""/></p>

## Security

<p align="center"><img src="assets/guide-safe.svg" width="100%" alt="Sheynix says: Safety notes from me. Keep private keys out of Git. I’ve also listed what still needs fixing, so nothing catches you by surprise."/></p>

- Firestore rules block direct client writes to scores, teams, connections and moderation data.
- Android releases are signed (ECDSA P-256) and checked before installation.
- AI and news API keys are kept in Firebase Secret Manager.
- Never commit service-account JSON files or `.release-keys/`.

## Known gaps

- The web app calls connection functions (`connSend`, `connRespond`, `connCancel`, `connRemove`, `connSuggest`, `connMutuals`), but their source is not in this repository.
- The real PDF round-trip test in `functions-test` currently fails with `bad XRef entry` on the sample file.
- `tests-quiz-year` currently reports 23 passed and 5 failed, around year switching and incomplete or contradictory profiles.
- The Sheynix worker and event feed server source are not included here.

<p align="center"><img src="assets/divider-glow.svg" width="100%" alt=""/></p>

## Contributing

<p align="center"><img src="assets/guide-bye.svg" width="100%" alt="Sheynix says: Happy studying! Found a bug or have an idea? Open an issue or a pull request. See you in the loop."/></p>

1. Fork and create a branch: `git checkout -b feat/your-idea`
2. Make your change and run the tests above.
3. Open a pull request with a clear description.

## Team

Built by [Sanketh VS](https://www.linkedin.com/in/sanketh-vs-522287380) and [Shwetha G](https://www.linkedin.com/in/shwetha-g-983320378).

## License

Released under the [MIT License](LICENSE).
