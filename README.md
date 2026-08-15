# FarmLog

Ghanaian farm input → yield → profit tracker in GHS. Next.js App Router, Auth.js, Drizzle, Neon Postgres. Hosted on Vercel.

## Local setup

```bash
cp .env.example .env.local
# fill DATABASE_URL, AUTH_SECRET, AUTH_URL
npm install
npm run db:push
npm run db:seed
npm run dev
```

Open http://localhost:3000.

Demo logins (from seed):

- Farmer: `ama@farmlog.test` / `FarmLog2026!`
- Admin: `admin@farmlog.test` / `Admin2026!`

## Vercel

The app is linked as **farmlog** on the Pelitech team (`DarkeyPeleg/FarmLog`, production branch `main`).

Required environment variables (Production, Preview, and Development):

- `DATABASE_URL` — Neon pooled connection string
- `AUTH_SECRET` — `openssl rand -base64 32`
- `AUTH_URL` — production URL (Preview can omit; Auth.js uses `trustHost`)

```bash
npx vercel link --yes --scope pelitech --project farmlog
npx vercel env pull .env.local --yes
npx vercel --prod
```
