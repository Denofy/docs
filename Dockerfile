# The documentation as a website: docker build -t denofy-docs .
FROM node:22-alpine AS build
WORKDIR /docs
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG DOCS_URL=https://docs.denofy.com
RUN DOCS_URL="$DOCS_URL" npm run build

FROM caddy:2-alpine
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /docs/build /srv
USER nobody
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s CMD ["wget", "-q", "-O", "/dev/null", "http://127.0.0.1:8080/health"]
