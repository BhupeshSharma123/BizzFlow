# BizFlow — Modern Small Business SaaS Platform

Production-ready Next.js 15 App Router SaaS starter for customers, invoices, expenses, inventory, employees, analytics, RBAC and settings.

## Stack
- Next.js 15, TypeScript, Server Actions
- SQLite + Prisma ORM
- Auth.js / NextAuth credentials auth
- Tailwind CSS v4 with shadcn-style UI primitives
- Framer Motion, Lucide Icons, Recharts
- Dark/light mode, responsive dashboard, CSV exports, printable invoice reports

## Quick Start
```bash
cp .env.example .env
npm install
npm run setup
npm run dev
```
Open http://localhost:3000.

Seeded demo account:
- `owner@bizflow.com`
- `password123`

## Useful scripts
```bash
npm run db:push      # create/update SQLite schema
npm run db:seed      # insert sample data
npm run build        # production build
```

## Key routes
- `/` premium landing page
- `/sign-in`, `/sign-up`, `/forgot-password`, `/verify-email`
- `/dashboard` overview
- `/dashboard/customers`, `/inventory`, `/invoices`, `/expenses`, `/employees`, `/analytics`, `/settings`
- `/api/search?q=` global search API
- `/api/export/customers`, `/api/export/products` CSV export
- `/api/reports/invoice/[id]` printable PDF-ready invoice HTML

## RBAC
Roles are implemented in `lib/rbac.ts` and enforced in Server Actions. Owner has full access, Manager has operational access, Employee has read and limited create permissions.
