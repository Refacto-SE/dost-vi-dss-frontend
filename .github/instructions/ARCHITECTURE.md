# Architecture

## Routing Structure

Next.js 16 App Router with route groups:

```
src/app/
├── layout.tsx              # Root layout (global styles, fonts)
├── page.tsx                # Landing/home page
├── (auth)/                 # Public auth routes (group doesn't affect URL)
│   └── login/page.tsx      # /login
└── (authenticated)/        # Protected routes (group doesn't affect URL)
    ├── layout.tsx          # Wraps with AppLayoutComponent (sidebar + header)
    ├── (evaluations)/      # Evaluator routes
    │   ├── dashboard/      # /dashboard
    │   ├── upload-project/ # /upload-project
    │   ├── prediction/     # /prediction
    │   ├── recommendation/ # /recommendation
    │   ├── project-database/ # /project-database
    │   ├── reports/        # /reports
    │   └── settings/       # /settings
    └── (admin)/            # Admin routes
        ├── admin-dashboard/ # /admin-dashboard
        └── user-management/ # /user-management
```

**Pattern:** Route groups `(auth)` and `(authenticated)` organize files without affecting URLs. Pages are thin wrappers that import feature components.

---

## Component Organization

### Feature-Based Colocated Structure

```
src/components/<feature>/
├── index.ts                 # Barrel export
├── <Feature>Page.tsx        # Main page component
├── <Feature>Context.tsx     # Context provider (if needed)
└── <sub-components>/        # Feature-specific UI
    ├── index.ts
    └── Component.tsx
```

**Examples in codebase:**

- `ai-prediction/` — PredictionPage, ProjectContext, selector-card, prediction-card
- `recommendation/` — RecommendationPage, project-context, recommendation-card
- `project-database/` — database-layout, project-list, search-project

### Shared Components

- **`src/components/ui/`** — shadcn/ui primitives (button, card, dialog, input)
  - ⚠️ Never edit directly; override via props or wrap
- **`src/components/app-layout/`** — Layout wrapper (sidebar + header)
- **`src/components/app-sidebar/`** — Sidebar with config in `config/sidebar.config.ts`

---

## State Management

### Current Implementation

1. **React Context** for feature-level UI state
   - Pattern: `ProjectContext` provides `selectedProject` + setter
   - Used in ai-prediction and recommendation features
2. **Mock Data** via `src/data/mockData.ts`
   - `mockProjectProposals` array
   - Custom hooks like `useRecommendations` calculate data based on IDs

3. **Component-local state** with `useState` for forms, toggles

**Note:** TanStack Query is installed but **not yet integrated**. When adding real API calls, use it for server state management.

### Planned Data Flow Architecture (Follow this if you are gonna make api integration from now on)

**Three-layer pattern for API integration:**

```
┌─────────────────────────────────────────────────────────┐
│ Pages (src/app/)                                        │
│ • Business logic                                        │
│ • Data fetching via hooks                               │
│ • Pass data to components as props                      │
└─────────────────────────────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────────┐
│ Hooks (src/hooks/)                                      │
│ • TanStack Query wrappers (useQuery, useMutation)       │
│ • Call service functions                                │
│ • Handle caching, loading, error states                 │
└─────────────────────────────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────────┐
│ Services (src/services/)                                │
│ • Pure functions for API calls                          │
│ • Use axios `api` instance                              │
│ • Return typed data                                     │
└─────────────────────────────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────────┐
│ Backend API                                             │
└─────────────────────────────────────────────────────────┘
```

**Example flow:**

```typescript
// 1. Service (pure function)
// src/services/projectService.ts
export async function fetchProjects() {
  const response = await api.get(API_ROUTES.PROJECT.LIST);
  return response.data;
}

// 2. Hook (TanStack Query wrapper)
// src/hooks/project/useProjects.ts
export function useProjects() {
  return useQuery({
    queryKey: ["projects"],
    queryFn: fetchProjects,
  });
}

// 3. Page (business logic)
// src/app/(authenticated)/project-database/page.tsx
export default function Page() {
  const { data: projects, isLoading } = useProjects();
  const filtered = projects?.filter(p => p.status === "Analyzed");
  return <DatabaseLayout projects={filtered} />;
}

// 4. Component (dumb/presentational)
// src/components/project-database/DatabaseLayout.tsx
export function DatabaseLayout({ projects }: { projects: Project[] }) {
  return <ProjectList projects={projects} />;
}
```

**Why this pattern?**

- ✅ **Separation of concerns:** Pages handle logic, components handle UI
- ✅ **Reusability:** Services and hooks can be used across pages
- ✅ **Testability:** Easy to test services, hooks, and components independently
- ✅ **Maintainability:** Clear boundaries between layers
- ✅ **Type safety:** Full TypeScript support throughout the chain

---

## Layout System

### Root Layout

`src/app/layout.tsx` — Global styles, fonts, metadata

### Authenticated Layout

`src/app/(authenticated)/layout.tsx` → Wraps with `AppLayoutComponent`

**AppLayoutComponent structure:**

- Fixed sidebar (collapsible, 14rem expanded / 4rem collapsed)
- Fixed header (69px height)
- Main content area (scrollable, adjusted for sidebar width)
- Uses `SidebarProvider` context for state

### Page Wrappers with Context

Some pages wrap feature components with providers:

```tsx
// src/app/(authenticated)/(evaluations)/prediction/page.tsx
export default function AIPredictionPage() {
  return (
    <ProjectProvider>
      <PredictionPage />
    </ProjectProvider>
  );
}
```

---

## File Structure

```
src/
├── app/            # Next.js App Router (pages, layouts)
├── components/     # UI components (feature-based + shared)
│   ├── ui/         # shadcn/ui primitives
│   └── <feature>/  # Feature components
├── hooks/          # Custom React hooks
├── lib/            # Framework-agnostic utilities
│   ├── api/        # API client, routes, token helpers
│   └── utils.ts    # cn() helper
├── services/       # API service layer (placeholder)
├── types/          # TypeScript types by feature
├── data/           # Mock data (temporary)
├── utils/          # Feature-specific utilities
└── assets/         # Static images
```

**Import pattern:** Use `@/` alias mapped to `src/` in `tsconfig.json`
