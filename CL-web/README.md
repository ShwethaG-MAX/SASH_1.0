<div align="center">

<img src="../assets/web-banner.svg" alt="Campus Loop Web, with Sheynix" width="100%"/>

![Firebase](https://img.shields.io/badge/Firebase-6d28d9?style=for-the-badge&logo=firebase&logoColor=white)
![Node](https://img.shields.io/badge/Node-22-4f46e5?style=for-the-badge&logo=nodedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-2563eb?style=for-the-badge&logo=javascript&logoColor=white)

**[Open the site](https://cse-c-hub.web.app)** · [Project overview](../README.md) · [Android app](../CL-app/README.md)

</div>

<p align="center"><img src="../assets/web-start.svg" width="100%" alt="Sheynix says: This is the web side One web page holds the whole interface. Firebase keeps the data and runs the trusted work behind it."/></p>

## Contents

[Overview](#overview) · [Architecture](#architecture) · [Features](#features-and-how-they-work) · [Data and security](#data-and-security) · [Setup and deployment](#setup-and-deployment) · [Troubleshooting](#troubleshooting)

## Overview

`CL-web` holds the web app, seven Cloud Functions codebases, security rules, indexes, tests and maintenance tools.

| Path | Purpose |
|---|---|
| `public/index.html` | The whole interface: HTML, CSS and JavaScript in one file |
| `public/version.json` | Signed description of the latest Android web release |
| `public/app-releases/` | Release ZIPs for the Android app |
| `public/docs/` | Academic calendar PDF |
| `functions-*/` | Server code, one folder per codebase |
| `firestore.rules`, `storage.rules` | Access control |
| `firestore.indexes.json` | Composite indexes and expiry (TTL) settings |
| `scripts/` | Project checks, back-fills, account tests |
| `tools/` | Release tool and study material importers |

There is no build step for the site. What you edit in `public/index.html` is what gets served.

<p align="center"><img src="../assets/divider-glow.svg" width="100%" alt=""/></p>

## Architecture

<p align="center"><img src="../assets/web-arch.svg" width="100%" alt="Sheynix says: How the pieces talk The page reads and writes Firestore. Anything that needs trust goes through a Cloud Function."/></p>

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','primaryTextColor':'#1e1b4b','secondaryColor':'#dbeafe','tertiaryColor':'#eff6ff','tertiaryTextColor':'#1e1b4b','lineColor':'#6366f1','actorBkg':'#ede9fe','actorBorder':'#7c3aed','actorTextColor':'#1e1b4b','signalColor':'#6366f1','signalTextColor':'#6366f1'}}}%%
flowchart TB
    U[Browser or Android WebView] --> H[Firebase Hosting]
    U --> A[Firebase Auth]
    U -->|reads and allowed writes| DB[(Firestore)]
    U -->|media and images| S[(Storage)]
    U -->|callables| F[Cloud Functions in asia-south1]
    F --> DB
    F --> M[Cloud Messaging]
    F --> N[News sources and optional AI]
    U --> X[Sheynix worker]
    U --> E[Event feed servers]
```

The Sheynix worker and the event feed servers are external. Their code is not in this repository.

### Inside `index.html`

The file is split into named `<script>` blocks, so you can search for the block you need.

| Area | Script ids |
|---|---|
| Sign-in and accounts | `loginGateJs`, `cseAccountJs`, `unameJs`, `adminsJs` |
| Navigation and shell | `sectionNavJs`, `clShellJs`, `appShellDetect` |
| Look and feel | `themeManager`, `appearanceJs`, `themeMenuJs`, `smoothUiJs` |
| Sheynix | `shxJs`, `shxFabJs`, `livingAvatarJs`, `dragonAvatarJs` |
| Contests | `quizJs`, `quizAdminJs`, `testJs`, `testAdminJs`, `xpHubJs` |
| Community | `chatModJs`, `chatEnhanceJs`, `announcementsJs` |
| Connect | `connectJs`, `teamsUiJs`, `discoverJs` |
| About | `clAboutJs` |

<p align="center"><img src="../assets/divider-glow.svg" width="100%" alt=""/></p>

## Features and how they work

<p align="center"><img src="../assets/web-feat.svg" width="100%" alt="Sheynix says: A tour of the screens Study tools, contests, chats, teams and events. Here is what each one does and how it behaves."/></p>

### Sign-in and accounts

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','primaryTextColor':'#1e1b4b','secondaryColor':'#dbeafe','tertiaryColor':'#eff6ff','tertiaryTextColor':'#1e1b4b','lineColor':'#6366f1','actorBkg':'#ede9fe','actorBorder':'#7c3aed','actorTextColor':'#1e1b4b','signalColor':'#6366f1','signalTextColor':'#6366f1'}}}%%
flowchart LR
    A[Open site] --> B{Role}
    B --> S[Student]
    B --> C[CR]
    B --> D[Admin]
    S --> E[Email or Google]
    S --> G[Guest]
    E --> P{Profile complete?}
    P -->|No| O[Onboarding]
    P -->|Yes| H[Home]
    O --> H
    G -->|link account later| P
```

- Profiles are keyed by user ID. Guests who upgrade keep their ID and progress.
- Accounts sync attendance, tasks, notes, favourites, saved events and preferences to `userData/{uid}/items`. Guests are not synced.
- Logging out clears personal local data.

### Study tools

- Timetable, academic calendar, tasks, personal calendar and daily notes.
- Attendance tracking with extra, substitute and previous classes.
- Study materials with favourites and recents, plus staff editing.

### Daily Quiz

- Three questions per quiz. Days and times follow IST.
- First-year students share one group. Second-year CSE, CSE AIML and ISE share another.
- Admins write questions, or generate drafts with an AI provider and review them.
- Answer keys stay on the server until a student submits.

| Time (IST) | Job |
|---|---|
| 00:00 | Daily rollover |
| Every hour at :15 | Make sure today’s quiz exists |
| 08:00 | Results notification |
| 18:00 | Evening reminder |
| 21:30 | Last call |

Default XP by rank (the admin can change these):

| Rank | 1 | 2 | 3 | 4 to 10 | 11 to 25 | Participation |
|---|---|---|---|---|---|---|
| XP | 100 | 80 | 65 | 40 | 25 | 10 |

### Tests

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','primaryTextColor':'#1e1b4b','secondaryColor':'#dbeafe','tertiaryColor':'#eff6ff','tertiaryTextColor':'#1e1b4b','lineColor':'#6366f1','actorBkg':'#ede9fe','actorBorder':'#7c3aed','actorTextColor':'#1e1b4b','signalColor':'#6366f1','signalTextColor':'#6366f1'}}}%%
sequenceDiagram
    participant A as Admin
    participant F as Functions
    participant S as Student
    A->>F: testExtract (PDF or DOCX, up to 6 MB)
    F-->>A: Draft questions
    A->>F: testSetStatus published
    S->>F: testStart
    F-->>S: Questions without answers, deadline
    S->>F: testSubmit
    F-->>S: Score, review, rank
```

- One attempt per student per test, timed by the server with a two minute grace period.
- Without an AI key, a rule-based parser reads numbered questions and options.
- Test XP is 10 for answering, plus up to 40 by percentage.

### Community

- Rooms: Common Chat (`linklearn`), First Year (`year1`) and Second Year (`year2`). Rules keep year rooms private.
- Replies, reactions, typing indicators, media and view-once messages.
- Exam Q&A, upcoming exams and LinkLearn links.
- Reports go to admins, who can warn, delete, restrict or dismiss. Actions are logged.

### Connect

- **People:** unique usernames, public profiles, connections and suggestions.
- **Teams:** requests, invites, roles, leadership transfer and reminders. Capacity is enforced in server transactions. Team size can be 2 to 20.
- **Events:** live feed listings and admin-managed hackathons, with team registration, shared plans and results.
- **Articles:** news from DEV.to, Hacker News and NewsData.io, refreshed at 05:30 IST and checked every 6 hours. Three reports from different students hide a comment.

<p align="center"><img src="../assets/divider-glow.svg" width="100%" alt=""/></p>

## Data and security

<p align="center"><img src="../assets/web-data.svg" width="100%" alt="Sheynix says: Where your data goes Firestore rules decide who can read and write. Scores and teams are changed by the server only."/></p>

| Area | Main collections | Who changes them |
|---|---|---|
| Accounts | `userProfiles`, `publicProfiles`, `usernames`, `userData` | The owner of the account, checked by rules |
| Quiz | `dailyQuizzes`, `quizAnswerKeys`, `quizAttempts`, `quizBoards` | Functions |
| Tests | `tests`, `testAttempts`, `testResults`, `testStats` | Functions; admins edit some test fields |
| XP | `xpTotals`, `quizXpLedger` | Functions |
| Community | `chatRooms`, `chatReports`, `chatModerationLog` | Students post; functions moderate |
| Teams | `teams`, `teamRequests`, `teamInvites`, `eventRegistrations` | Functions for membership; members for plans |
| Content | `studyMaterials`, `announcements`, `manualHackathons`, `discoverArticles` | Staff or functions |

- Admin means the Auth custom claim `owner: true`.
- Only the main admin can grant or revoke admin access.
- Uploads are limited by type and size in `storage.rules`.
- Keep service-account files and `.release-keys/` out of Git.

### Functions

| Codebase | Main functions |
|---|---|
| `account` | `accountDelete`, `adminGrant`, `adminRevoke`, `adminList` |
| `community` | `chatReport`, `chatModerate` |
| `discover` | `discoverRefresh`, `discoverPostComment`, moderation calls |
| `quiz` | `quizGetToday`, `quizStart`, `quizSubmit`, `quizAdmin*` |
| `syllabus` | `xpGetSummary` |
| `teams` | `teamCreate`, request and invite calls, `peerFollowers` |
| `test` | `testExtract`, `testStart`, `testSubmit` |

See [API-CONTRACT.md](API-CONTRACT.md) and [ACCOUNTS-SYNC.md](ACCOUNTS-SYNC.md). Parts of them are older than the code.

<p align="center"><img src="../assets/divider-glow.svg" width="100%" alt=""/></p>

## Setup and deployment

<p align="center"><img src="../assets/web-run.svg" width="100%" alt="Sheynix says: Run it yourself Install the packages, add your secrets, test, then deploy. Take it one step at a time."/></p>

You need Node.js 22, the Firebase CLI and a Firebase project on the Blaze plan for scheduled functions and secrets.

```bash
cd CL-web
for d in functions-*/; do (cd "$d" && npm ci); done
firebase functions:secrets:set QUIZ_AI_API_KEY
firebase functions:secrets:set NEWSDATA_API_KEY   # use "none" to skip NewsData
```

For your own project, change `.firebaserc` and the Firebase config in `index.html`. Enable Email/Password, Google and Anonymous sign-in, and add your domains to the authorised list.

### Test

```bash
for d in account community discover syllabus teams test; do (cd functions-$d && npm test); done
(cd functions-quiz && node test-notify.js)
(cd tests-quiz-year && npm install && npm test)
bash scripts/check-all.sh
```

These use stand-ins for Firebase. Test rules and sign-in separately.

### Deploy

```bash
firebase deploy --only firestore,storage
firebase deploy --only functions
firebase deploy --only hosting
```

Deploy rules and functions before the site when a change depends on them. Android releases are made with `tools/release/release.mjs`; see the [app README](../CL-app/README.md).

<p align="center"><img src="../assets/divider-glow.svg" width="100%" alt=""/></p>

## Troubleshooting

<p align="center"><img src="../assets/web-help.svg" width="100%" alt="Sheynix says: Stuck? Look here Common errors and their fixes, plus the things that are still unfinished. You’ve got this!"/></p>

| Problem | Try this |
|---|---|
| “Discover service is not reachable” | Deploy `functions:discover` |
| Index error on a leaderboard or Discover | Wait for the index to finish building |
| Leaderboard asks for an academic year | Re-select the year in Settings, Academic profile |
| Google sign-in fails for your own domain | Add it to Auth authorised domains |

### Known gaps

- Source for the connection functions (`connSend`, `connRespond`, `connCancel`, `connRemove`, `connSuggest`, `connMutuals`) is not in this repository.
- The PDF round-trip test in `functions-test` fails with `bad XRef entry`.
- `tests-quiz-year` last reported 23 passed and 5 failed.

## License

[MIT](../LICENSE)
