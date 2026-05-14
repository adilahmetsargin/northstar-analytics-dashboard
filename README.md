# Northstar Analytics

Portfolio-grade SaaS analytics dashboard for frontend developer proposals and Upwork case studies.

## Features

- Responsive dashboard shell with sidebar navigation
- KPI cards for MRR, active accounts, at-risk accounts and seats
- Revenue and churn charts with Recharts
- Account health table with search, region and status filters
- Zustand client state for dashboard filters
- React Hook Form + Zod login flow
- Dark mode, toast feedback and global error boundary
- Jest + React Testing Library coverage
- Netlify-ready Next.js deployment config

## Run Locally

```bash
npm install
npm run dev
```

## Verify

```bash
npm test
npm run build
```

## Netlify

- Build command: `npm run build`
- Publish directory: `.next`
- Node version: `20`
- Environment variables: none required for this demo
