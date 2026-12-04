# ============================================
# Wedding API — Multi-stage Production Dockerfile
# ============================================

# ---- Stage 1: Build ----
FROM node:22-alpine AS builder

WORKDIR /app

# 종속성 설치를 먼저 실행하여 캐싱을 최적화
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

# 소스 코드 복사 후 빌드
COPY tsconfig.json tsconfig.build.json nest-cli.json ./
COPY src/ src/
RUN yarn build

# 런타임에 필요 없는 devDependencies 제거
RUN yarn install --production --frozen-lockfile --ignore-scripts

# ---- Stage 2: Production Runner ----
FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

# 빌드 결과물과 운영 의존성만 복사 (node 이미지 기본 non-root 사용자)
COPY --from=builder --chown=node:node /app/node_modules ./node_modules
COPY --from=builder --chown=node:node /app/dist ./dist
COPY --chown=node:node package.json ./

USER node

EXPOSE 8002

# MONGODB_URL, CORS_ORIGIN은 실행 시 환경변수로 주입 (docker-compose 참고)
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD node -e "fetch('http://localhost:' + (process.env.PORT || 8002) + '/login/health').then(r => { if (!r.ok) throw new Error(); process.exit(0); }).catch(() => process.exit(1))"

CMD ["node", "dist/main.js"]
