# Build
FROM node:22-alpine AS builder

WORKDIR /app
COPY package*.json tsconfig*.json ./
COPY packages/shared/package.json packages/shared/
COPY packages/server/package.json packages/server/

RUN npm ci --workspaces

COPY packages/shared/ packages/shared/
COPY packages/server/ packages/server/

RUN npm run build --workspace=packages/shared
RUN npm run build --workspace=packages/server

# Production
FROM node:22-alpine AS production

WORKDIR /app

RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001

COPY --from=builder /app/packages/server/dist ./dist
COPY --from=builder /app/packages/server/node_modules ./node_modules
COPY --from=builder /app/node_modules ./node_modules
COPY package*.json ./

ENV NODE_ENV=production
EXPOSE 4000

USER nodejs
CMD ["node", "dist/main.js"]
