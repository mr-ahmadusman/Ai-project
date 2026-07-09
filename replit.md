# Career Assistant Monorepo

Contains the "NexCareer" AI Career Assistant Platform (`artifacts/career-assistant`), a frontend-only React app for resume analysis, resume building, mock interviews, cover letters, and skill-gap analysis — plus a scaffold API server and mockup sandbox artifact.

## Run & Operate

- `pnpm --filter @workspace/career-assistant run dev` — run the career-assistant frontend (its own workflow)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000, currently unused by career-assistant)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string (not required by career-assistant)

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)
- career-assistant: React + Vite, Tailwind, Radix UI primitives, wouter (routing), react-hook-form + zod, TanStack Query, Recharts, Framer Motion, lucide-react

## Where things live

- `artifacts/career-assistant/src/pages/public` — Home, About, Pricing, Login, Signup
- `artifacts/career-assistant/src/pages/user` — Dashboard, ResumeAnalyzer, ResumeBuilder, MockInterview, CoverLetter, SkillGap, Profile
- `artifacts/career-assistant/src/pages/admin` — AdminDashboard/Analytics, ManageUsers, ManageJobRoles
- `artifacts/career-assistant/src/api/*Api.ts` — mock API functions (no real backend) with typed request/response interfaces, ready to be swapped for real calls later
- `artifacts/career-assistant/src/context/AuthContext.tsx` — mock auth context (localStorage-backed), source of the `User` type
- `artifacts/career-assistant/src/index.css` — CSS-variable theme tokens; `.theme-admin` class switches to the admin (spring-green/teal) palette

## Architecture decisions

- career-assistant is frontend-only by design (per original build spec) — no database, no OpenAPI spec, no api-server routes; all data is mocked with simulated network delay.
- Uses wouter for routing instead of react-router-dom (already in the scaffold, satisfies the routing requirement without adding a new dependency).
- Auth is entirely mocked: any email logs in, "admin" in the email grants the admin role, password "wrong" fails. Not real security — do not wire real users to it as-is.

## Product

NexCareer: resume ATS scoring, AI resume builder with live preview (experience/education/certifications/skills), mock interview chat, cover letter generation, skill-gap analysis, and an admin panel (user management, job-role configuration, analytics).

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- lucide-react does not export `Cross2Icon` (that's a Radix Icons name) — use `X` from lucide-react instead.
- career-assistant's UI kit is a shadcn-style set generated ad hoc; always add real types (Radix ComponentPropsWithoutRef + custom props) rather than `any`.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
