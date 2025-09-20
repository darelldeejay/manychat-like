FROM node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json* ./
RUN if [ -f package-lock.json ]; then npm ci --ignore-scripts; else npm install --ignore-scripts; fi
COPY . .
ARG VITE_API_URL=http://172.16.0.10:3000
ENV VITE_API_URL=$VITE_API_URL
RUN npm run build

FROM caddy:2-alpine
WORKDIR /usr/share/caddy
COPY --from=build /app/dist ./
COPY <<'CADDY' /etc/caddy/Caddyfile
:80 {
  root * /usr/share/caddy
  encode zstd gzip
  try_files {path} /index.html
  file_server
}
CADDY
EXPOSE 80
