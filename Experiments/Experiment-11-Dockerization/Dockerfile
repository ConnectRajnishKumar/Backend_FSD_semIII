# Production Dockerfile for Experiment 11 Node.js + MongoDB API
FROM node:22-alpine AS base

WORKDIR /usr/src/app

# Set production environment defaults
ENV NODE_ENV=production
ENV PORT=3011

# Copy dependency manifests first for better Docker layer caching
COPY package*.json ./
RUN npm ci --omit=dev

# Copy application source
COPY src ./src

# Run as non-root built-in node user for security
USER node

EXPOSE 3011

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:' + (process.env.PORT || 3011) + '/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "src/server.js"]
