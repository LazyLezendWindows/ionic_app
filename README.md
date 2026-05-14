# Netflix Ionic Angular Clone (Angular / Ionic)

This repo also contains a **Vue** starter app in `../vue_app/`.


Production-ready Ionic Angular starter with Firebase email/password auth, protected routes, privacy page, and static hosting config for free deploy targets.

## Local setup

```bash
npm install
npm run start
```

Open `http://localhost:4200`.

## Firebase auth

1. Create a Firebase project.
2. Enable Authentication -> Sign-in method -> Email/Password.
3. Add your app's web config to:
   - `src/environments/environment.ts`
   - `src/environments/environment.prod.ts`
4. Add your deployed domain in Firebase Authentication -> Settings -> Authorized domains.

Only use Firebase web config in this frontend. Never commit service account keys or admin SDK credentials.

## Free deploy

Build output is `www/browser`.

Netlify:
```bash
npm run build
```
Deploy this folder with the included `netlify.toml`.

Vercel:
Use the included `vercel.json`.

Firebase Hosting:
```bash
npm run build
firebase deploy --only hosting
```
