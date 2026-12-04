<<<<<<< HEAD
<<<<<<< HEAD
# FlowLedger

A full-stack personal and small-business finance manager. Track transactions,
create invoices, organise categories and read clear financial reports.

## Stack

- **Client** – React + TypeScript + Vite, Redux Toolkit / RTK Query, React Router
- **Server** – Node.js + Express + TypeScript, Prisma ORM, Zod, JWT auth

## Project layout

```
FlowLedger/
├── frontend/   # React SPA
└── backend/    # Express REST API
```

## Getting started

```bash
# 1. Install dependencies for both workspaces
npm install

# 2. Configure the server environment
cp backend/.env.example backend/.env
# edit backend/.env with your PostgreSQL connection string and JWT secret

# 3. Generate the Prisma client and run migrations
npm run db:generate
npm run db:migrate

# 4. (optional) load demo data
npm run db:seed

# 5. Run client + server together
npm run dev
```

- Client: http://localhost:5173
- API:    http://localhost:4000/api
- Health: http://localhost:4000/api/health

## Scripts

| Command            | Description                                  |
| ------------------ | -------------------------------------------- |
| `npm run dev`      | Run client and server concurrently           |
| `npm run build`    | Build both workspaces                        |
| `npm run db:migrate` | Apply Prisma migrations                    |
| `npm run db:seed`  | Load demo categories, transactions and an invoice |

## Demo account (after seeding)

- Email: `demo@flowledger.dev`
- Password: `Password123!`
=======
# FlowLadger
>>>>>>> 621d6435aea3f6e04ab5e2178c1233d18a18260c
=======
# FlowLedger
>>>>>>> 925254010996f1c4a7c53f87fa05cee5298628bf
