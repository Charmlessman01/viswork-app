FROM node AS builder

WORKDIR /app

RUN corepack enable
RUN corepack prepare pnpm@latest --activate

COPY package.json pnpm-lock.yaml ./
RUN pnpm install

COPY . .
RUN pnpm build

FROM node AS runner

WORKDIR /app

COPY --from=builder /app/build /app

EXPOSE 3000

CMD ["node", "index.js"]

