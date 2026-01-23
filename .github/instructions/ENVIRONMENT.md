# Environment Configuration

## Environment Variables

### Required Variables

Create `.env` in project root:

```bash
# Backend API URL
NEXT_PUBLIC_API_URL=http://localhost:4000
```

**⚠️ Important:** Variables prefixed with `NEXT_PUBLIC_` are exposed to the browser.

### Environment Files

| File              | Purpose                      | Committed? |
| ----------------- | ---------------------------- | ---------- |
| `.env`            | Local development            | ❌ No      |
| `.env.example`    | Template                     | ✅ Yes     |
| `.env.local`      | Local overrides (not in Git) | ❌ No      |
| `.env.production` | Production build values      | Depends    |

### Usage in Code

```typescript
// ✅ Correct - browser accessible
const apiUrl = process.env.NEXT_PUBLIC_API_URL;

// ❌ Wrong - server-only, not accessible in client components
const secret = process.env.API_SECRET;
```

---

## Development Setup

### Prerequisites

- **Node.js:** 18.x or higher
- **npm:** 9.x or higher
- **Backend:** Running at `http://localhost:4000`

### Initial Setup

```bash
# Install dependencies
npm install

# Copy environment template
cp .env.example .env

# Edit .env with your values
nano .env

# Run development server
npm run dev
```

### Development Server

```bash
npm run dev
```

- Runs on `http://localhost:3000`
- Hot Module Replacement (HMR) enabled
- TypeScript type checking in real-time

---

## Build & Production

### Production Build

```bash
npm run build
```

**Build process:**

1. TypeScript compilation
2. Next.js optimization
3. Static page generation
4. Bundle size analysis

### Start Production Server

```bash
npm run start
```

Runs optimized production build on port 3000.

### Environment Variables in Production

**For Vercel/Netlify:**

- Add `NEXT_PUBLIC_API_URL` in dashboard
- Do not commit `.env.production`

**For Docker:**

- Pass via `-e` flag or `docker-compose.yml`

```bash
docker run -e NEXT_PUBLIC_API_URL="https://api.example.com" app
```

---

## Scripts Reference

| Command             | Description                     |
| ------------------- | ------------------------------- |
| `npm run dev`       | Start dev server with HMR       |
| `npm run build`     | Production build                |
| `npm run start`     | Start production server         |
| `npm run lint`      | Run ESLint checks               |
| `npm run format`    | Format code with Prettier       |
| `npm run typecheck` | TypeScript validation (no emit) |
| `npm run test`      | Run Vitest unit tests           |
| `npm run test:ui`   | Interactive test UI             |
| `npm run coverage`  | Test coverage report            |

---

## Docker Setup

### Build Image

```bash
docker build -t dost-vi-dss-frontend .
```

### Run Container

```bash
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_API_URL="http://localhost:4000" \
  dost-vi-dss-frontend
```

### Docker Compose (with backend)

```yaml
version: "3.8"
services:
  frontend:
    build: .
    ports:
      - "3000:3000"
    environment:
      NEXT_PUBLIC_API_URL: http://backend:4000
    depends_on:
      - backend

  backend:
    image: dost-vi-dss-backend
    ports:
      - "4000:4000"
```

---

## Troubleshooting

### Port Already in Use

**Error:** `Port 3000 is already in use`

**Solution:**

```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm run dev
```

### Environment Variables Not Loaded

**Check:**

1. File named exactly `.env` (not `.env.txt`)
2. Variables prefixed with `NEXT_PUBLIC_`
3. Restart dev server after changing `.env`

**Debug:**

```typescript
console.log("API URL:", process.env.NEXT_PUBLIC_API_URL);
```

### Build Errors

**Type errors:**

```bash
npm run typecheck
```

**Lint errors:**

```bash
npm run lint -- --fix
```

**Clear cache:**

```bash
rm -rf .next
npm run build
```

### Module Not Found

**Check:**

1. Import path uses `@/` alias
2. Module exists in `node_modules` (run `npm install`)
3. TypeScript config has path mapping

---

## Performance Tuning

### Build Optimization

**Analyze bundle size:**

```bash
ANALYZE=true npm run build
```

### Runtime Configuration

**next.config.ts:**

```typescript
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ["example.com"],
  },
};
```

### Caching Strategy

**TanStack Query defaults:**

```typescript
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000, // 1 minute
      cacheTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});
```

---

## Security Considerations

### Environment Variables

❌ **Never commit:**

- JWT secrets
- API keys
- Database credentials
- Production URLs

✅ **Safe to commit:**

- `.env.example` template
- Public API URLs (dev)

### localStorage Security

**Current:** Tokens stored in `localStorage` (vulnerable to XSS)

**TODO:** Migrate to httpOnly cookies for production:

- Backend sets cookie on login
- Browser sends automatically with requests
- Not accessible to JavaScript (XSS protection)

### CORS Configuration

**Backend must allow frontend origin:**

```typescript
// Backend CORS config (NestJS example)
app.enableCors({
  origin: "http://localhost:3000",
  credentials: true,
});
```
