---
title: Dockerizing a Node.js API, step by step
date: 2026-11-20
summary: A small, production-friendly Dockerfile for a Node API, and why each line is there.
---

Shipping an API is a lot calmer when "it works on my machine" also means "it works on the server". Docker gets you there. Here's the setup I reach for with a typical Node.js + Express API.

## 1. Start from a slim base image

```dockerfile
FROM node:22-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
```

`npm ci` installs exactly what's in the lockfile, which keeps builds repeatable. Copying `package*.json` before the rest of the code means Docker can cache this layer, so dependencies only reinstall when they actually change.

## 2. Copy the app and run as a non-root user

```dockerfile
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=deps /app/node_modules ./node_modules
COPY . .
USER node
EXPOSE 3000
CMD ["node", "server.js"]
```

The multi-stage build keeps the final image small, and `USER node` means that if something goes wrong inside the container, it isn't running as root.

## 3. Ignore what doesn't belong in the image

Add a `.dockerignore`:

```
node_modules
.git
.env
npm-debug.log
```

This keeps secrets and local junk out of the image, and makes builds faster.

## 4. Add a health check

```dockerfile
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://localhost:3000/health || exit 1
```

Orchestrators like Docker Compose and Kubernetes can then restart the container if the API stops responding.

## 5. Build and run

```bash
docker build -t my-api .
docker run -p 3000:3000 --env-file .env my-api
```

That's it: a small image, cached dependencies, no root user, and a health check. From here it's a short step to a CI pipeline that builds and pushes this image on every merge.
