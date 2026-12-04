
# 빌드 단계
FROM node:22 AS build

WORKDIR /app

# 종속성 설치를 먼저 실행하여 캐싱을 최적화
COPY package.json .
COPY yarn.lock .

RUN yarn install

COPY . .

RUN yarn build

############################

FROM node:22

WORKDIR /app

COPY --from=build /app .

RUN yarn global add pm2

# MONGODB_URL은 실행 시 환경변수로 주입 (docker-compose env_file 등)

CMD ["pm2-runtime", "start", "ecosystem.config.cjs"]