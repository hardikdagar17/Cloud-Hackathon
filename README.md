# CloudWise
Hardik Dagar, 2500321540067. Problem 2. Summary: Compares cloud options, monthly costs and elastic scaling for startups.

## System parameters
70% utilisation, minimum 1 instance, 1 hour scale-up delay. Set in `lib/config.js`.

## Architecture
Browser -> Next.js on Vercel (UI and serverless API, PaaS) -> Neon Postgres (managed database). Add diagram.

## Zero cost
Vercel Hobby and Neon Free. Confirm no card was entered.

## Scaling to 800 users
Functions scale out; the database is the likely first limit. The serverless driver queries over HTTP. Load-test before claiming numbers.

## Setup and API
`npm install`, copy `.env.example` to `.env.local`, set `DATABASE_URL`, `npm run dev`.
- `POST /api/estimate` body: `{users,storageGB,dataOutGB,curve:[24 numbers],osControl,onCampus,shared}`
- `POST /api/scenarios` same body plus `name`; returns `{id}`
- `GET /health`

Pages: `/scenario/{id}`, `/compare`, `/how-we-decide`

## Declaration
Built with help from Claude (AI).
