# Conventions

## Code Style

### Component Structure

```tsx
"use client"; // Only if using hooks/events/context

import { ComponentProps } from "@/types/...";
import { cn } from "@/lib/utils";

export function ComponentName({ prop1, prop2 }: ComponentProps) {
  return (
    <div className={cn("base-classes", condition && "conditional-class")}>
      {/* content */}
    </div>
  );
}
```

### Naming Conventions

| Pattern             | Example                                                         |
| ------------------- | --------------------------------------------------------------- |
| **Components**      | PascalCase: `PredictionPage`, `SelectorCard`                    |
| **Page components** | `<Feature>Page`: `PredictionPage`, `RecommendationPage`         |
| **Sub-components**  | `<Feature><Part>`: `PredictionCard`, `RecommendationList`       |
| **Hooks**           | camelCase with `use` prefix: `useProject`, `useRecommendations` |
| **Context**         | `<Feature>Context`: `ProjectContext`                            |
| **Utilities**       | camelCase: `cn`, `getAccessToken`                               |
| **Types**           | PascalCase: `ProjectProposal`, `Recommendation`                 |

### File Naming

- Components: PascalCase `.tsx` — `PredictionPage.tsx`
- Utilities: camelCase `.ts` — `token.ts`, `utils.ts`
- Barrel exports: `index.ts` in every feature folder

---

## Styling Conventions

### Tailwind Theme

**Custom colors** (defined in `tailwind.config.ts`):

```typescript
colors: {
  primary: { DEFAULT: "#0033A0", foreground: "#FFFFFF" },
  accent: { DEFAULT: "#FCD116", foreground: "#000000" },
  background: { DEFAULT: "#EDF4F7", paper: "#FFFFFF" },
  border: { DEFAULT: "#D8E1E6" },
  destructive: { DEFAULT: "#CE1126", foreground: "#FFFFFF" },
}
```

### Utility Function

**Always use `cn()` for conditional classes:**

```typescript
import { cn } from "@/lib/utils";

<div className={cn("base-class", condition && "conditional-class")} />
```

`cn()` merges with `clsx` and resolves conflicts with `tailwind-merge`.

### Styling Rules

✅ **DO:**

- Use Tailwind utility classes
- Use theme colors (`primary`, `accent`, `background`, `border`)
- Responsive: `sm:`, `md:`, `lg:` breakpoints
- Use `cn()` for className merging

❌ **DON'T:**

- Inline styles (unless dynamic values required)
- Hardcode colors (use theme)
- Edit `src/components/ui/` files directly

---

## TypeScript Conventions

### Strict Mode

`tsconfig.json` has `"strict": true` — all types must be defined.

### Type Organization

Types organized by feature in `src/types/<feature>/`:

```
src/types/
├── prediction/
│   └── index.ts
├── project-database/
│   └── index.ts
└── recommendation/
    ├── index.ts
    └── recommendation.type.ts
```

**Pattern:** Define types inline or in separate `.type.ts` files, export via barrel.

### Import Aliases

```typescript
// tsconfig.json paths config
"@/*": ["./src/*"]

// Usage
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api/client";
```

---

## Component Patterns

### Client vs Server Components

**Add `"use client"` directive when:**

- Using React hooks (`useState`, `useEffect`, `useContext`)
- Event handlers (`onClick`, `onChange`)
- Browser APIs (`localStorage`, `window`)

**Example:**

```tsx
"use client";

import { useState } from "react";

export function InteractiveComponent() {
  const [state, setState] = useState(false);
  // ...
}
```

### Context Pattern

**Standard pattern used in codebase:**

```tsx
// <Feature>Context.tsx
"use client";
import { createContext, useContext, useState } from "react";

const FeatureContext = createContext<ContextType | undefined>(undefined);

export function FeatureProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState(initialValue);
  return (
    <FeatureContext.Provider value={{ state, setState }}>
      {children}
    </FeatureContext.Provider>
  );
}

export function useFeature() {
  const context = useContext(FeatureContext);
  if (!context)
    throw new Error("useFeature must be used within FeatureProvider");
  return context;
}
```

### Barrel Exports

Every feature folder has `index.ts`:

```typescript
// src/components/<feature>/index.ts
export { FeaturePage } from "./FeaturePage";
export { FeatureContext, useFeature } from "./FeatureContext";
```

**Usage:**

```typescript
import { FeaturePage, useFeature } from "@/components/<feature>";
```

---

## Code Quality

### Tools

- **ESLint:** `eslint.config.mjs` extends Next.js config
- **Prettier:** Auto-format on save
- **TypeScript:** Strict mode
- **Husky + lint-staged:** Pre-commit hooks

### Commands

```bash
npm run lint       # ESLint checks
npm run format     # Prettier formatting
npm run typecheck  # TypeScript validation
```

### Pre-commit Hooks

`lint-staged` runs on commit:

- Prettier format
- ESLint fix
- Type check
