# Common Tasks

## Adding a New Feature

### 1. Create Feature Folder

```bash
mkdir -p src/components/<feature-name>
cd src/components/<feature-name>
```

### 2. Create Page Component

```tsx
// <Feature>Page.tsx
"use client";

import { PageHeader } from "./<feature>-header";
import { FeatureContent } from "./<feature>-content";

export function FeaturePage() {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <PageHeader />
      <FeatureContent />
    </div>
  );
}
```

### 3. Create Barrel Export

```typescript
// index.ts
export { FeaturePage } from "./FeaturePage";
```

### 4. Add Route

```tsx
// src/app/(authenticated)/(evaluations)/<route>/page.tsx
import { FeaturePage } from "@/components/<feature-name>";

export default function Page() {
  return <FeaturePage />;
}
```

### 5. Register in Sidebar

Edit `src/components/app-sidebar/config/sidebar.config.ts`:

```typescript
import { NewIcon } from "lucide-react";

export const evaluationItems: SidebarItemConfig[] = [
  // ... existing items
  { label: "Feature Name", key: "feature-key", icon: NewIcon },
];

export const getSidebarHref = (key: string) => {
  // ... existing mappings
  if (key === "feature-key") return "/feature-route";
  return `/${key}`;
};
```

### 6. Add Types

```typescript
// src/types/<feature-name>/index.ts
export interface FeatureData {
  id: string;
  name: string;
  // ... more fields
}
```

### 7. Add Mock Data (temporary)

```typescript
// src/data/mockData.ts
export const mockFeatureData: FeatureData[] = [
  { id: "1", name: "Example" },
  // ...
];
```

---

## Adding a Context Provider

### Create Context File

```tsx
// src/components/<feature>/FeatureContext.tsx
"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface FeatureContextType {
  selectedItem: string | null;
  setSelectedItem: (id: string | null) => void;
}

const FeatureContext = createContext<FeatureContextType | undefined>(undefined);

export function FeatureProvider({ children }: { children: ReactNode }) {
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  return (
    <FeatureContext.Provider value={{ selectedItem, setSelectedItem }}>
      {children}
    </FeatureContext.Provider>
  );
}

export function useFeature() {
  const context = useContext(FeatureContext);
  if (!context) {
    throw new Error("useFeature must be used within FeatureProvider");
  }
  return context;
}
```

### Wrap Page with Provider

```tsx
// src/app/(authenticated)/(evaluations)/<route>/page.tsx
import { FeaturePage } from "@/components/<feature>";
import { FeatureProvider } from "@/components/<feature>/FeatureContext";

export default function Page() {
  return (
    <FeatureProvider>
      <FeaturePage />
    </FeatureProvider>
  );
}
```

---

## Adding a Custom Hook

### Create Hook File

```typescript
// src/hooks/<feature>/useFeatureData.ts
import { useMemo } from "react";
import { mockFeatureData } from "@/data/mockData";

export function useFeatureData(filterId?: string) {
  return useMemo(() => {
    if (!filterId) return mockFeatureData;
    return mockFeatureData.filter((item) => item.id === filterId);
  }, [filterId]);
}
```

### Create Barrel Export

```typescript
// src/hooks/<feature>/index.ts
export { useFeatureData } from "./useFeatureData";
```

### Usage

```typescript
import { useFeatureData } from "@/hooks/<feature>";

function Component() {
  const data = useFeatureData("filter-id");
  // ...
}
```

---

## Adding a Form

### 1. Create Form Component

```tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function FeatureForm() {
  const [formData, setFormData] = useState({ name: "", email: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
      </div>
      <div>
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
      </div>
      <Button type="submit">Submit</Button>
    </form>
  );
}
```

### 2. Add API Integration (when ready)

```typescript
import { api } from "@/lib/api/client";
import { API_ROUTES } from "@/lib/api/routes";

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
    await api.post(API_ROUTES.FEATURE.CREATE, formData);
    // Handle success
  } catch (error) {
    // Handle error
    console.error(error);
  }
};
```

---

## Connecting to Backend API

**Follow the three-layer pattern: Service → Hook → Page → Component**

### 1. Check API Route Exists

```typescript
// src/lib/api/routes.ts
export const API_ROUTES = {
  FEATURE: {
    LIST: "/features",
    BY_ID: (id: string) => `/features/${id}`,
    CREATE: "/features",
    UPDATE: (id: string) => `/features/${id}`,
    DELETE: (id: string) => `/features/${id}`,
  },
};
```

### 2. Create Service Functions

**Services are pure functions that talk directly to the backend.**

```typescript
// src/services/featureService.ts
import { api } from "@/lib/api/client";
import { API_ROUTES } from "@/lib/api/routes";
import { FeatureData } from "@/types/<feature>";

/**
 * Fetch all features
 */
export async function fetchFeatures(): Promise<FeatureData[]> {
  const response = await api.get(API_ROUTES.FEATURE.LIST);
  return response.data;
}

/**
 * Fetch single feature by ID
 */
export async function fetchFeatureById(id: string): Promise<FeatureData> {
  const response = await api.get(API_ROUTES.FEATURE.BY_ID(id));
  return response.data;
}

/**
 * Create new feature
 */
export async function createFeature(
  data: Partial<FeatureData>
): Promise<FeatureData> {
  const response = await api.post(API_ROUTES.FEATURE.CREATE, data);
  return response.data;
}

/**
 * Update feature
 */
export async function updateFeature(
  id: string,
  data: Partial<FeatureData>
): Promise<FeatureData> {
  const response = await api.put(API_ROUTES.FEATURE.UPDATE(id), data);
  return response.data;
}

/**
 * Delete feature
 */
export async function deleteFeature(id: string): Promise<void> {
  await api.delete(API_ROUTES.FEATURE.DELETE(id));
}
```

### 3. Create TanStack Query Hooks

**Hooks wrap services with TanStack Query for caching and state management.**

```typescript
// src/hooks/feature/useFeatures.ts
import { useQuery } from "@tanstack/react-query";
import { fetchFeatures } from "@/services/featureService";

export function useFeatures() {
  return useQuery({
    queryKey: ["features"],
    queryFn: fetchFeatures,
  });
}
```

```typescript
// src/hooks/feature/useFeature.ts
import { useQuery } from "@tanstack/react-query";
import { fetchFeatureById } from "@/services/featureService";

export function useFeature(id: string) {
  return useQuery({
    queryKey: ["features", id],
    queryFn: () => fetchFeatureById(id),
    enabled: !!id, // Only fetch if ID exists
  });
}
```

```typescript
// src/hooks/feature/useCreateFeature.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createFeature } from "@/services/featureService";
import { toast } from "sonner";

export function useCreateFeature() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createFeature,
    onSuccess: () => {
      // Invalidate and refetch features list
      queryClient.invalidateQueries({ queryKey: ["features"] });
      toast.success("Feature created successfully");
    },
    onError: (error) => {
      toast.error(`Failed to create feature: ${error.message}`);
    },
  });
}
```

```typescript
// src/hooks/feature/index.ts
export { useFeatures } from "./useFeatures";
export { useFeature } from "./useFeature";
export { useCreateFeature } from "./useCreateFeature";
```

### 4. Use Hooks in Pages (Business Logic)

**Pages handle data fetching and business logic.**

```tsx
// src/app/(authenticated)/(evaluations)/features/page.tsx
"use client";

import { useFeatures } from "@/hooks/feature";
import { FeatureList } from "@/components/features";
import { useState } from "react";

export default function FeaturesPage() {
  const { data: features, isLoading, error } = useFeatures();
  const [searchTerm, setSearchTerm] = useState("");

  // Business logic: filtering, sorting, etc.
  const filteredFeatures = features?.filter((f) =>
    f.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) return <div>Loading features...</div>;
  if (error) return <div>Error loading features</div>;

  return (
    <FeatureList
      features={filteredFeatures}
      searchTerm={searchTerm}
      onSearchChange={setSearchTerm}
    />
  );
}
```

### 5. Keep Components Dumb (Presentational)

**Components receive data via props and focus on UI.**

```tsx
// src/components/features/FeatureList.tsx
import { FeatureData } from "@/types/<feature>";
import { FeatureCard } from "./feature-card";
import { Input } from "@/components/ui/input";

interface FeatureListProps {
  features: FeatureData[];
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

export function FeatureList({
  features,
  searchTerm,
  onSearchChange,
}: FeatureListProps) {
  return (
    <div className="space-y-4">
      <Input
        placeholder="Search features..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <div className="grid gap-4">
        {features.map((feature) => (
          <FeatureCard key={feature.id} feature={feature} />
        ))}
      </div>
    </div>
  );
}
```

---

## Adding Tests (Vitest)

### Unit Test Example

```typescript
// src/components/<feature>/__tests__/FeaturePage.test.tsx
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { FeaturePage } from "../FeaturePage";

describe("FeaturePage", () => {
  it("renders page header", () => {
    render(<FeaturePage />);
    expect(screen.getByText("Feature Title")).toBeInTheDocument();
  });
});
```

### Run Tests

```bash
npm run test         # Run once
npm run test:ui      # Interactive UI
npm run coverage     # Coverage report
```

---

## Debugging Tips

### Check API Requests

**Browser DevTools Network tab** shows requests with:

- Auth headers (Bearer token)
- Response status codes
- Error messages

### Check Token

```typescript
import { getAccessToken } from "@/lib/api/token";
console.log("Token:", getAccessToken());
```

### Check Environment Variables

```typescript
console.log("API URL:", process.env.NEXT_PUBLIC_API_URL);
```

### Check Context State

```typescript
const { selectedItem } = useFeature();
console.log("Selected:", selectedItem);
```

---

## Common Errors

### Hydration Errors

**Cause:** Server HTML doesn't match client HTML.

**Solution:** Ensure client-only code has `"use client"` directive.

### Token Not Attached

**Cause:** Token expired or not in localStorage.

**Solution:** Check token helpers are used, implement refresh logic.

### Cannot Find Module

**Cause:** Import path incorrect.

**Solution:** Use `@/` alias for `src/` imports.

### Type Errors

**Cause:** TypeScript strict mode.

**Solution:** Define all types explicitly, no `any`.
