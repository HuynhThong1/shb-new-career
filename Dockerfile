# syntax=docker/dockerfile:1

ARG NODE_VERSION=24
# Mirror của Docker Official Image trên AWS Public ECR (tránh rate limit của Docker Hub). Đổi thành `node` để dùng Docker Hub.
ARG NODE_IMAGE=public.ecr.aws/docker/library/node

# ---- deps: cài toàn bộ dependencies (cần devDependencies để build) ----
FROM ${NODE_IMAGE}:${NODE_VERSION}-alpine AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci

# ---- builder: next build (output: standalone) ----
FROM ${NODE_IMAGE}:${NODE_VERSION}-alpine AS builder
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
# Host mà site được truy cập (vd: https://career-stg.example.vn). Dùng cho og:image / og:url khi chia sẻ link; để trống = mặc định trong lib/site.ts.
ARG SITE_URL
ENV SITE_URL=${SITE_URL}
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# ---- runner: image chạy production, chỉ chứa output standalone ----
FROM ${NODE_IMAGE}:${NODE_VERSION}-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

RUN addgroup --system --gid 1001 nodejs \
 && adduser --system --uid 1001 nextjs

COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/ >/dev/null || exit 1

CMD ["node", "server.js"]
