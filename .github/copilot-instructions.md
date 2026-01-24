# Copilot Instructions for dost-vi-dss-frontend

Quick navigation to organized instruction guides.

## 📖 Documentation

| Guide                                                 | Purpose                                                  |
| ----------------------------------------------------- | -------------------------------------------------------- |
| [ARCHITECTURE.md](instructions/ARCHITECTURE.md)       | Routing, component organization, state patterns, layouts |
| [CONVENTIONS.md](instructions/CONVENTIONS.md)         | Code style, naming, TypeScript patterns, barrel exports  |
| [API-INTEGRATION.md](instructions/API-INTEGRATION.md) | Axios setup, token management, API routes, mock data     |
| [COMMON-TASKS.md](instructions/COMMON-TASKS.md)       | How-to guides for adding features, forms, hooks, tests   |
| [ENVIRONMENT.md](instructions/ENVIRONMENT.md)         | Env vars, dev setup, Docker, scripts, troubleshooting    |

## ⚡ Quick Facts

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript strict
- **Styling:** Tailwind CSS 4 + shadcn/ui + custom theme (`#0033A0`, `#FCD116`)
- **State:** React Context + TanStack Query provider in root layout
- **API:** Axios client with interceptors, centralized routes
- **Auth:** Access token in memory via AuthContext, refresh token HttpOnly cookie with auto-refresh on 401
- **UI:** shadcn/ui primitives + lucide-react icons + Recharts
- **Architecture:** Services → Hooks (TanStack Query) → Pages (business logic) → Components (dumb/presentational)

## 🎯 Key Rules

| ✅ Do                                             | ❌ Don't                                  |
| ------------------------------------------------- | ----------------------------------------- |
| Use `@/` imports for `src/`                       | Hardcode API URLs                         |
| Colocate feature code                             | Edit `components/ui/` directly            |
| Use `cn()` for className merging                  | Access `localStorage` directly for tokens |
| Use `API_ROUTES` constants                        | Inline `fetch`/`axios` calls              |
| Add `"use client"` for hooks/events               | Mix server/client components incorrectly  |
| Follow existing patterns (check similar features) | Commit `.env` or secrets                  |

## 📍 Module Locations

| Area              | Purpose                    | Location                    |
| ----------------- | -------------------------- | --------------------------- |
| **App routes**    | Pages, layouts, routing    | `src/app/`                  |
| **Features**      | Colocated components       | `src/components/<feature>/` |
| **UI primitives** | shadcn/ui components       | `src/components/ui/`        |
| **Services**      | API calls (pure functions) | `src/services/`             |
| **Hooks**         | TanStack Query wrappers    | `src/hooks/`                |
| **API utilities** | Axios client, routes       | `src/lib/api/`              |
| **Types**         | TypeScript definitions     | `src/types/`                |
| **Mock data**     | Temporary data             | `src/data/`                 |

## 🚀 Common Commands

```bash
npm run dev          # Dev server (localhost:3000)
npm run build        # Production build
npm run lint         # ESLint checks
npm run typecheck    # TypeScript validation
npm run test         # Vitest unit tests
```

## 🔍 Key Files

- **Root layout:** [src/app/layout.tsx](../src/app/layout.tsx) — global styles, fonts, QueryClient/Auth providers
- **Auth layout:** [src/app/(authenticated)/layout.tsx](<../src/app/(authenticated)/layout.tsx>) — protected routes wrapper
- **API client:** [src/lib/api/client.ts](../src/lib/api/client.ts) — Axios + interceptors + refresh retry
- **API routes:** [src/lib/api/routes.ts](../src/lib/api/routes.ts) — endpoint constants
- **Sidebar config:** [src/components/app-sidebar/config/sidebar.config.ts](../src/components/app-sidebar/config/sidebar.config.ts) — nav items

## ⚠️ Important Notes

- **Mock data is temporary** — backend integration ongoing; real auth is wired
- **Route guards enabled** — `(authenticated)/layout.tsx` redirects to `/login` when not authenticated
- **Auto refresh** — axios interceptor retries once on 401 via refresh token cookie; access token held in memory
- **TypeScript strict** — all types required, no `any`
- **shadcn/ui managed** — don't edit `components/ui/` directly
- **Feature-colocated** — pages + components + hooks + types together
