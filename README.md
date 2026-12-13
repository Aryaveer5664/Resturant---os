# Restaurant OS

Demo restaurant management platform: dashboard, interactive 3D floor, QR menu and ordering, kitchen and waiter requests, billing, analytics, inventory, staff, and an owner page lock.

**This is a demo.** The login is a role picker, data lives in memory and resets on refresh, and payments are simulated. See "Before real use" below.

## Run locally

```bash
npm install
npm run dev
```

Open the address shown in the terminal (usually http://localhost:5173).

## Deploy with GitHub and Vercel

1. Create a new empty repository on GitHub, then in this folder run:
   ```bash
   git init
   git add .
   git commit -m "Restaurant OS"
   git branch -M main
   git remote add origin https://github.com/YOUR-NAME/restaurant-os.git
   git push -u origin main
   ```
2. In Vercel choose **Add New > Project**, import the repository.
3. Vercel detects Vite automatically (build command `npm run build`, output folder `dist`). Click **Deploy**.

## Project layout

- `src/components/` page sections as React components (markup).
- `src/app/legacy.js` application logic (data, 3D floor, orders, billing, analytics, lock).
- `src/styles.css` all styling, with dark and light themes.

## Before real use

- Replace the demo role picker with real authentication (for example Supabase Auth).
- Move data from memory to a database with per-branch access rules.
- Add real payments through a licensed payment provider.
- The owner page lock is only a browser-side convenience, not real security.
