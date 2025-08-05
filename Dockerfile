# Define node image to use
FROM node:20-bullseye-slim as base

# ------------- DEPENDENCIES -------------
FROM base AS deps
RUN apt-get update && apt-get upgrade -y
RUN apt-get install -y --no-install-recommends dumb-init
WORKDIR /app

# Install dependencies
COPY ./package*.json /app
RUN npm ci

# ---------------- BUILDER ----------------
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/package*.json .
COPY ./public ./public
COPY ./src ./src
COPY ./.eslintrc.json .
COPY ./next.config.js .
COPY ./postcss.config.js .
COPY ./tailwind.config.js .
COPY ./tsconfig.json .

# Disable telemetry during the build (https://nextjs.org/telemetry)
ENV NEXT_TELEMETRY_DISABLED 1

# build the site
RUN npm run build

# --------------- PRODUCTION ---------------
FROM base
LABEL org.opencontainers.image.source = "https://github.com/rikomx"
COPY --from=deps /usr/bin/dumb-init /usr/bin/dumb-init
WORKDIR /app

# general settings
ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1
ENV PORT 3000

# non-root user/group
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
# Automatically leverage output traces to reduce image size
# https://nextjs.org/docs/advanced-features/output-file-tracing
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone .
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# change to non-root user
USER nextjs

EXPOSE 3000
CMD ["dumb-init", "node", "server.js"]
