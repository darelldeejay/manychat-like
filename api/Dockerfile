FROM node:20-alpine AS base
WORKDIR /app
RUN apk add --no-cache python3 make g++ bash

# deps para compilar (incluye @nestjs/cli en devDependencies)
COPY package.json ./
RUN npm install --ignore-scripts

# copiar config + código y compilar
COPY nest-cli.json tsconfig.json ./
COPY migrations ./migrations
COPY src ./src
RUN npm run build

# verificación explícita: falla si no existe dist
RUN test -d dist && echo "dist OK" || (echo "dist NO existe"; ls -lah; exit 1)

# -------- runtime --------
FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
RUN apk add --no-cache tini curl
ENTRYPOINT ["/sbin/tini","--"]

COPY --from=base /app/node_modules ./node_modules
COPY --from=base /app/dist ./dist
COPY --from=base /app/migrations ./migrations

EXPOSE 3000
CMD ["node","dist/main.js"]
