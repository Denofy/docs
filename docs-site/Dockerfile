# The documentation as a website. Build it in the folder above: docker build -f docs-site/Dockerfile .
FROM node:22-alpine AS build
WORKDIR /denofy/docs-site
COPY docs-site/package.json docs-site/package-lock.json ./
RUN npm ci
# Everything, because the build checks links to the source code. None of it is in the finished image.
COPY . /denofy
ARG DOCS_URL=https://docs.denofy.com
RUN DOCS_URL="$DOCS_URL" npm run build

FROM caddy:2-alpine
COPY docs-site/Caddyfile /etc/caddy/Caddyfile
COPY --from=build /denofy/docs-site/build /srv
USER nobody
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s CMD ["wget", "-q", "-O", "/dev/null", "http://127.0.0.1:8080/health"]
