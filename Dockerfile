# syntax=docker/dockerfile:1.6
FROM node:20-alpine AS deps
WORKDIR /app
# Build tools for native modules (better-sqlite3). Prebuilds usually cover
# alpine-x64, but keep these around as a fallback.
RUN apk add --no-cache python3 make g++ libc6-compat
COPY package.json package-lock.json* ./
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi

FROM node:20-alpine AS builder
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=6700
ENV HOSTNAME=0.0.0.0
ENV DATA_DIR=/data

# libstdc++ is needed for the better-sqlite3 native binary at runtime.
RUN apk add --no-cache libstdc++ \
 && addgroup --system --gid 1001 nodejs \
 && adduser --system --uid 1001 nextjs \
 && mkdir -p /data \
 && chown -R nextjs:nodejs /data

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 6700
VOLUME ["/data"]
CMD ["node", "server.js"]
