# API Integration

## Axios Client Setup

### Base Configuration

**File:** `src/lib/api/client.ts`

```typescript
import axios from "axios";
import { getAccessToken } from "./token";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

// Request interceptor - attach access token
api.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor - log errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Logs HTTP errors (401, 403, etc.)
    console.error("HTTP Error:", error.response?.status);
    return Promise.reject(error);
  }
);
```

**⚠️ TODO:** Token refresh logic not implemented yet in response interceptor.

---

## API Routes Constants

**File:** `src/lib/api/routes.ts`

```typescript
export const API_ROUTES = {
  AUTH: {
    LOGIN: "/auth/login",
    SIGNUP: "/auth/signup",
    LOGOUT: "/auth/logout",
    REFRESH: "/auth/refresh",
    PROFILE: "/auth/profile",
  },
  PROJECT: {
    CREATE: "/project-proposals",
    LIST: "/project-proposals",
    BY_ID: (id: string) => `/project-proposals/${id}`,
    UPDATE: (id: string) => `/project-proposals/${id}`,
    DELETE: (id: string) => `/project-proposals/${id}`,
    // ... more routes
  },
  EVALUATION: {
    TRIGGER: (projectId: string) => `/projects/${projectId}/evaluate`,
    GET_PROJECT: (projectId: string) => `/projects/${projectId}/evaluation`,
    // ... more routes
  },
  ANALYTICS: {
    DASHBOARD: "/analytics/dashboard",
    EVALUATED_PROJECTS: "/analytics/evaluated-projects",
    // ... more routes
  },
  // ... more route groups
} as const;
```

**Pattern:** Route functions for dynamic segments, constants for static paths.

---

## Token Management

**File:** `src/lib/api/token.ts`

```typescript
// localStorage helpers for JWT tokens
export function getAccessToken(): string | null;
export function setAccessToken(token: string): void;
export function getRefreshToken(): string | null;
export function setRefreshToken(token: string): void;
export function clearTokens(): void;
```

**Usage pattern:**

```typescript
import { api } from "@/lib/api/client";
import { API_ROUTES } from "@/lib/api/routes";
import { setAccessToken, setRefreshToken } from "@/lib/api/token";

// Login example
const response = await api.post(API_ROUTES.AUTH.LOGIN, { email, password });
const { accessToken, refreshToken } = response.data;
setAccessToken(accessToken);
setRefreshToken(refreshToken);
```

**⚠️ Critical Rules:**

- Never access `localStorage` directly for tokens
- Always use token helper functions
- Tokens stored client-side (plan: move to httpOnly cookies)

---

## Current State (Mock Data)

### Mock Data Pattern

**File:** `src/data/mockData.ts`

```typescript
export const mockProjectProposals: ProjectProposal[] = [
  {
    id: "proj-001",
    title: "Smart Irrigation System",
    proponent: "AgroTech Solutions Inc.",
    sector: "Agriculture",
    budget: "PHP 2,500,000",
    status: "Analyzed",
    successRate: 88,
    // ...
  },
  // ... more projects
];
```

**Current usage:**

```typescript
import { mockProjectProposals } from "@/data/mockData";

// In component or hook
const project = mockProjectProposals.find((p) => p.id === selectedId);
```

### Custom Hooks with Mock Logic

**Example:** `src/hooks/recommendation/useRecommendations.ts`

```typescript
export function useRecommendations(): Recommendation[] {
  const { selectedProject } = useProject();

  return useMemo(() => {
    if (selectedProject.id === "proj-006") {
      // Return specific recommendations for this project
      return [
        /* ... */
      ];
    }
    // Default recommendations
    return [
      /* ... */
    ];
  }, [selectedProject]);
}
```

**Pattern:** Logic based on mock data IDs, will be replaced with API calls.

---

## Planned Architecture

### Data Flow Pattern

```
Backend API
    ↓
Services (src/services/)        ← Direct Axios calls to backend
    ↓
Hooks (src/hooks/)              ← TanStack Query wrappers
    ↓
Pages (src/app/)                ← Business logic lives here
    ↓
Components (src/components/)    ← Dumb/presentational components
```

**Philosophy:**

- **Services:** Pure functions that talk to backend via `api` instance
- **Hooks:** TanStack Query hooks wrapping services for caching/state
- **Pages:** Smart components with business logic, data fetching
- **Components:** Dumb/presentational, receive data via props

**Benefits:**

- Separation of concerns (data fetching vs presentation)
- Reusable services and hooks
- Testable business logic at page level
- Components stay simple and composable

---

## Migration to Real API (TODO)

### Step 1: Setup TanStack Query Provider

TanStack Query is **already installed** but not configured.

**Add provider to root layout:**

```tsx
// src/app/layout.tsx
"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

export default function RootLayout({ children }) {
  // Create client inside component to avoid sharing between requests
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000, // 1 minute
            cacheTime: 5 * 60 * 1000, // 5 minutes
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
```

### Step 2: Create Service Functions

**Services are pure functions that make API calls.**

```typescript
// src/services/projectService.ts
import { api } from "@/lib/api/client";
import { API_ROUTES } from "@/lib/api/routes";
import { ProjectProposal } from "@/types/recommendation";

/**
 * Fetch all project proposals
 */
export async function fetchProjects(): Promise<ProjectProposal[]> {
  const response = await api.get(API_ROUTES.PROJECT.LIST);
  return response.data;
}

/**
 * Fetch single project by ID
 */
export async function fetchProjectById(id: string): Promise<ProjectProposal> {
  const response = await api.get(API_ROUTES.PROJECT.BY_ID(id));
  return response.data;
}

/**
 * Create new project proposal
 */
export async function createProject(
  data: Partial<ProjectProposal>
): Promise<ProjectProposal> {
  const response = await api.post(API_ROUTES.PROJECT.CREATE, data);
  return response.data;
}

/**
 * Update existing project
 */
export async function updateProject(
  id: string,
  data: Partial<ProjectProposal>
): Promise<ProjectProposal> {
  const response = await api.put(API_ROUTES.PROJECT.UPDATE(id), data);
  return response.data;
}

/**
 * Delete project
 */
export async function deleteProject(id: string): Promise<void> {
  await api.delete(API_ROUTES.PROJECT.DELETE(id));
}
```

### Step 3: Create TanStack Query Hooks

**Hooks wrap services with TanStack Query for caching and state management.**

```typescript
// src/hooks/project/useProjects.ts
import { useQuery } from "@tanstack/react-query";
import { fetchProjects } from "@/services/projectService";

export function useProjects() {
  return useQuery({
    queryKey: ["projects"],
    queryFn: fetchProjects,
  });
}
```

```typescript
// src/hooks/project/useProject.ts
import { useQuery } from "@tanstack/react-query";
import { fetchProjectById } from "@/services/projectService";

export function useProject(id: string) {
  return useQuery({
    queryKey: ["projects", id],
    queryFn: () => fetchProjectById(id),
    enabled: !!id, // Only fetch if ID exists
  });
}
```

```typescript
// src/hooks/project/useCreateProject.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createProject } from "@/services/projectService";

export function useCreateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createProject,
    onSuccess: () => {
      // Invalidate and refetch projects list
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });
}
```

```typescript
// src/hooks/project/index.ts
export { useProjects } from "./useProjects";
export { useProject } from "./useProject";
export { useCreateProject } from "./useCreateProject";
```

### Step 4: Use Hooks in Pages

**Pages contain business logic and use hooks for data.**

```tsx
// src/app/(authenticated)/(evaluations)/project-database/page.tsx
"use client";

import { useProjects } from "@/hooks/project";
import { DatabaseLayout } from "@/components/project-database";

export default function ProjectDatabasePage() {
  const { data: projects, isLoading, error } = useProjects();

  // Business logic: filter, sort, etc.
  const filteredProjects = projects?.filter((p) => p.status === "Analyzed");

  if (isLoading) return <div>Loading projects...</div>;
  if (error) return <div>Error loading projects</div>;

  return <DatabaseLayout projects={filteredProjects} />;
}
```

### Step 5: Keep Components Dumb

**Components receive data via props and focus on presentation.**

```tsx
// src/components/project-database/DatabaseLayout.tsx
import { ProjectProposal } from "@/types/recommendation";
import { ProjectList } from "./project-list";

interface DatabaseLayoutProps {
  projects: ProjectProposal[];
}

export function DatabaseLayout({ projects }: DatabaseLayoutProps) {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <h1>Project Database</h1>
      <ProjectList projects={projects} />
    </div>
  );
}
```

**Before (mixed concerns):**

```tsx
// ❌ Component doing data fetching
export function DatabaseLayout() {
  const { data: projects } = useProjects(); // Business logic in component
  return <ProjectList projects={projects} />;
}
```

**After (separation of concerns):**

```tsx
// ✅ Page does data fetching
export default function Page() {
  const { data: projects } = useProjects(); // Business logic at page level
  return <DatabaseLayout projects={projects} />;
}

// ✅ Component receives props
export function DatabaseLayout({ projects }) {
  return <ProjectList projects={projects} />;
}
```

---

## Authentication Flow

### Current Implementation

1. **Login:** POST to `API_ROUTES.AUTH.LOGIN`
2. **Backend returns:** `{ accessToken, refreshToken }`
3. **Store tokens:** `setAccessToken()`, `setRefreshToken()`
4. **Redirect:** Navigate to `/dashboard`

### TODO: Token Refresh

**Add to response interceptor:**

```typescript
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Attempt token refresh
      const refreshToken = getRefreshToken();
      if (refreshToken) {
        const response = await axios.post(API_ROUTES.AUTH.REFRESH, {
          refreshToken,
        });
        setAccessToken(response.data.accessToken);
        // Retry original request
        return api(error.config);
      }
      // Redirect to login
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);
```

### TODO: Route Guards

**Option 1: Middleware**

```typescript
// middleware.ts
import { NextResponse } from "next/server";

export function middleware(request) {
  const token = request.cookies.get("accessToken");
  if (!token) {
    return NextResponse.redirect("/login");
  }
}

export const config = {
  matcher: ["/dashboard/:path*", "/prediction/:path*"],
};
```

**Option 2: Layout-level checks**

```tsx
// src/app/(authenticated)/layout.tsx
"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getAccessToken } from "@/lib/api/token";

export default function AuthenticatedLayout({ children }) {
  const router = useRouter();

  useEffect(() => {
    if (!getAccessToken()) {
      router.push("/login");
    }
  }, [router]);

  return <AppLayoutComponent>{children}</AppLayoutComponent>;
}
```
