FROM node:25-alpine AS builder

WORKDIR /app

COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install --frozen-lockfile

COPY prisma ./prisma
# В билдере тоже нужна DATABASE_URL для генерации клиента
ENV DATABASE_URL="postgresql://postgres:postgres@postgres:5432/aviapic_auth_service"
RUN npx prisma generate

COPY . .
RUN pnpm run build

FROM node:25-alpine

WORKDIR /app

COPY --from=builder /app/package.json /app/pnpm-lock.yaml ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/.env ./.env

EXPOSE 8000

CMD sh -c "npx prisma migrate deploy && node dist/cmd/app/index.js"