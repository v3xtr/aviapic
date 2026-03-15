FROM node:25-alpine AS builder
WORKDIR /app
RUN npm install -g pnpm
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY prisma ./prisma/

RUN npx prisma generate

COPY . .

RUN pnpm run build

FROM node:25-alpine

WORKDIR /app

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package.json ./
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/internal/docs ./internal/docs
COPY --from=builder /app/prisma.config.ts ./ 

EXPOSE 8000

CMD node dist/cmd/app/index.js