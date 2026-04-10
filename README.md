# Bhagavad Gita — Web App

A Vue 3 single-page application for exploring the Bhagavad Gita: chapter grid, verse reading, bookmarks and favorites, optional backend APIs, and a Krishna AI chat experience. Authentication is handled with **Firebase Auth** (email/password, verification, password reset).

## Tech stack

| Area | Choice |
|------|--------|
| UI | Vue 3 (Composition API, `<script setup>`) |
| Build | Vite 7 |
| Routing | Vue Router 5 |
| Auth | Firebase Auth |
| HTTP | Axios (authenticated calls) |
| Styles | SCSS + shared CSS variables |

## Prerequisites

- **Node.js** `^20.19.0` or `>=22.12.0` (see `package.json` `engines`)
- A **Firebase** project with Email/Password sign-in enabled
- Optional: a **backend** (e.g. Django) for verses, bookmarks, favorites, and the AI agent

## Getting started

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

Production build:

```bash
npm run build
npm run preview   # optional: serve dist locally
```

## Environment Variables

Create a `.env` or `.env.local` in the project root (Vite exposes only variables prefixed with `VITE_`).

### Required Variables

| Variable | Purpose | Required |
|----------|---------|----------|
| `VITE_FIREBASE_API_KEY` | Firebase Web API key | Yes |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase auth domain | Yes |
| `VITE_FIREBASE_PROJECT_ID` | GCP / Firebase project id | Yes |
| `VITE_FIREBASE_STORAGE_BUCKET` | Storage bucket | Yes |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | FCM sender id | Yes |
| `VITE_FIREBASE_APP_ID` | Firebase app id | Yes |

### Optional Variables

| Variable | Purpose | Default |
|----------|---------|---------|
| `VITE_API_BASE_URL` | Backend API origin | Dev: `https://localhost:8000`<br>Prod: `https://gita-esbz.onrender.com` |

### Environment-Based API URLs

The app automatically switches API domains based on the build environment:
- **Development** (`npm run dev`): Uses `https://localhost:8000`
- **Production** (`npm run build`): Uses `https://gita-esbz.onrender.com`

Override this behavior by setting `VITE_API_BASE_URL`.

> **Security:** Do not commit real production secrets to public repos. The `.env` file is gitignored by default. For production deployments, configure environment variables in your hosting platform (Netlify, Vercel, etc.).

## NPM scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Type-check-free production build to `dist/` |
| `npm run preview` | Serve `dist/` locally |

## Project structure (`src/`)

```
src/
├── main.js                 # App bootstrap, router, auth listener
├── App.vue                 # Root shell (RouterView only)
├── auth/
│   ├── authState.js        # Firebase user ref + listener init
│   └── authGuard.js        # Route guard (public vs protected routes)
├── config/
│   └── firebase.config.js  # Firebase client configuration
├── api/                    # Backend HTTP wrappers (axios + auth header)
├── composables/            # Shared Vue logic (bookmarks, validation)
├── data/
│   └── verseLibrary.js     # Local verse fallback content
├── pages/                  # Route-level views (home, grid, verse, saved, random)
├── views/                  # Auth screens (login, signup, forgot password)
├── components/
│   ├── layout/             # App shell + main chat area
│   ├── sidebar/            # Navigation + user card
│   ├── header/             # Top bar actions
│   ├── verse/              # Verse reading UI (hero, breadcrumb, detail)
│   ├── grid/               # Chapter grid + daily reflection card
│   ├── saved/              # Saved items list UI
│   ├── chat/               # AI chat UI
│   ├── cards/              # Reusable cards
│   └── ui/                 # Icons, avatars, spinners, overlays
├── utils/                  # constants, Firebase helpers, verse helpers
└── styles/                 # Global SCSS (variables, base reset)
```

## Authentication flow

1. **Public routes** (`login`, `signup`, `forgot-password`) are listed in `AUTH_PUBLIC_ROUTE_NAMES` in `constants.js`.
2. **`authNavigationGuard`** (`authGuard.js`) calls **`checkTokenValidity`** (`firebaseAuth.js`): user signed in, email verified, token refresh OK.
3. Logged-in users hitting a public auth route are redirected to `/home` (except login with `?redirect=` handling).
4. **Logout** clears `localStorage` and performs a full navigation to `/` so bookmark state cannot desync from storage.

## Backend API (optional)

Paths are defined on `API` in `src/utils/constants.js`. Typical endpoints:

- `POST /user/login/` — after Firebase sign-in (Bearer token)
- `GET /getVerse/:chapter/:verse` — verse payload
- Bookmark / favorite CRUD under `/manager/...`
- `POST /agent/chat/` — AI assistant (`prompt`, optional `user_name` / `name`)

Override base URL with `VITE_API_BASE_URL`.

## Features (high level)

- **Home** — Krishna AI chat, suggestions, regenerate on latest reply (see `AppLayout.vue` / `MainContent.vue`).
- **Grid** — All chapters; **Daily reflection** uses last-viewed chapter from `localStorage` (`lastViewedChapter.js`).
- **Verse** — Breadcrumb, hero (Sanskrit / English sections), commentary, verse grid navigation, bookmark & favorite toggles with loading overlay on save.
- **Random** — Random verse from API with local fallback.
- **Saved** — Bookmarks vs favorites tabs; lists refreshed from API per tab.
- **Forgot password** — Firebase `sendPasswordResetEmail`.

## Firebase console checklist

- Enable **Email/Password** provider.
- Add **Authorized domains** for your dev and production hosts.
- Configure **password reset** email template and action URL as needed.

## Static assets

- Chapter images: `public/chapter_images/` (see `CHAPTER_IMAGES` in `constants.js`).
- Auth hero images: e.g. `public/signin.jpg`, `public/signup.png`.

## Code comments

Every module under `src/` has a short **file-level** description: Vue SFCs use an HTML comment above `<template>`; scripts add a `/** … */` block where logic is non-trivial; `.js` utilities and `api/*` use a top-of-file JSDoc-style header. Global SCSS files use `//` headers. This keeps noise low while making it easy to scan the codebase.

## Deployment

### Netlify Deployment

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy the `dist/` folder:**
   - Drag and drop the `dist/` folder to [Netlify Drop](https://app.netlify.com/drop)
   - Or use Netlify CLI: `netlify deploy --prod --dir=dist`

3. **Configure environment variables in Netlify:**
   Go to **Site settings > Environment variables** and add all `VITE_FIREBASE_*` variables.

### Other Static Hosts

The `dist/` folder contains a static build suitable for any static hosting:
- Vercel: `vercel --prod`
- Firebase Hosting: `firebase deploy`
- GitHub Pages: Copy `dist/` contents to `gh-pages` branch

### Pre-Deployment Checklist

- [ ] All `VITE_FIREBASE_*` environment variables are set in hosting platform
- [ ] Firebase Authorized Domains include your production domain
- [ ] Backend API (`gita-esbz.onrender.com`) is accessible and CORS-configured for your domain
- [ ] `npm run build` completes without errors
- [ ] `npm run preview` shows the app correctly locally

## Security Notes

- **No hardcoded credentials** — All API keys and secrets must be provided via environment variables
- Firebase config validates required variables at runtime and logs errors if any are missing
- The app will not function correctly without proper Firebase configuration

## License

Private project (`"private": true` in `package.json`). Add a license file if you open-source the repo.
