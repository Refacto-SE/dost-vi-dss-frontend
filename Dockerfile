# Stage 1: Install dependencies
FROM node:22-alpine AS deps
WORKDIR /app

COPY package*.json ./
RUN npm ci

# ─────────────────────────────────────────────────────────────────────────────

# Stage 2: Build the application
FROM node:22-alpine AS builder
WORKDIR /app

# Accept build argument for public API URL.
# IMPORTANT: NEXT_PUBLIC_* variables are inlined into the JS bundle at build
# time. They cannot be overridden at runtime. The correct URL must be set in
# .env (NEXT_PUBLIC_API_URL) before building the image.
ARG NEXT_PUBLIC_API_URL=http://localhost:4000/api/v1

# Copy dependencies from deps stage
COPY --from=deps /app/node_modules ./node_modules

# Copy source code
COPY . .

ENV NEXT_TELEMETRY_DISABLED=1
ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}

RUN npm run build

# ─────────────────────────────────────────────────────────────────────────────

# Stage 3: Production runner (lean standalone image)
#
# next.config.ts `output: "standalone"` generates a self-contained server
# bundle at .next/standalone — no node_modules install needed here.
# Final image is ~150MB vs ~500MB+ without standalone mode.
FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# Create non-root user for security
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Copy static public assets
COPY --from=builder /app/public ./public

# Copy the standalone server bundle (includes a minimal node_modules subset)
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./

# Copy static file output (CSS, JS chunks, images)
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

# Start the standalone Next.js server
CMD ["node", "server.js"]