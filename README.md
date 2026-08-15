# KK Insight — Web Platform

Monorepo for the KK Insight website at Telkom University Jakarta.

## Structure

```
project/
├── frontend/   # Next.js + React + TypeScript + Tailwind CSS (App Router)
├── backend/    # NestJS + TypeScript REST API (port 3001)
├── .gitignore
└── README.md
```

## Frontend

```
cd frontend
cp .env.example .env.local   # fill in your Supabase values
npm install
npm run dev                  # runs on http://localhost:3000
```

## Backend

```
cd backend
cp .env.example .env         # fill in your values
npm install
npm run start:dev            # runs on http://localhost:3001
```
