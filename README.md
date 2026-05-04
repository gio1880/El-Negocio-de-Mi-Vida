# Jessica's Portable Cafe Planner

A private planning dashboard for turning Jessica's portable cafe idea into a real launch plan. It tracks roadmap tasks, licensing, purchases, recipes, private location leads, and notes.

## Stack

- React + Vite frontend
- Node + Express backend
- Prisma + PostgreSQL
- Cookie-based private login
- Render-ready deployment

## Environment Variables

Create these in Render:

- `DATABASE_URL`: Render Postgres connection string
- `JWT_SECRET`: long random secret
- `ADMIN_EMAIL`: Jessica's login email
- `ADMIN_PASSWORD_HASH`: bcrypt hash from `npm run hash-password -- "your-password"`
- `CLIENT_ORIGIN`: deployed Render app URL, for example `https://your-app.onrender.com`
- `NODE_ENV`: `production`
- `PORT`: provided automatically by Render

Optional later:

- `RESEND_API_KEY`: email reminders
- `S3_BUCKET`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`: uploaded files or photos

## Local Setup

```bash
npm install
cp .env.example .env
npm run hash-password -- "choose-a-password"
npm run db:push
npm run db:seed
npm run dev
```

Local frontend: `http://localhost:5173`

Local backend: `http://localhost:3001`

## Render Deployment

1. Create a new Render Blueprint from this repo, or create a Node web service plus Postgres database manually.
2. Add the required environment variables.
3. Set build command to:

```bash
npm install && npm run build && npm run db:push && npm run db:seed
```

4. Set start command to:

```bash
npm start
```

The seed script is idempotent for the starter roadmap: it only creates default records when those tables are empty.

## Official Planning Sources

The seeded licensing tracker includes links to:

- NYC Mobile Food Vendors
- NYC Mobile Food Vending License
- NYC Restricted Area Mobile Food Vending Permit
- NYC Temporary Food Service Establishment Permit
- NYS Sales Tax Certificate of Authority
- IRS EIN

This app is planning support, not legal advice. Jessica should confirm final requirements with NYC/NYS agencies or a qualified professional.
