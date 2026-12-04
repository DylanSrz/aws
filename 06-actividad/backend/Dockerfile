# ---------- Etapa 1: compilar ----------
FROM node:24-alpine AS build
WORKDIR /app

# Instalar dependencias (se cachea mientras package*.json no cambie)
COPY package.json package-lock.json ./
RUN npm ci

# Compilar TypeScript a dist/ y dejar solo dependencias de producción
COPY . .
RUN npm run build && npm prune --omit=dev

# ---------- Etapa 2: imagen final, liviana ----------
FROM node:24-alpine
ENV NODE_ENV=production
WORKDIR /app

COPY --from=build --chown=node:node /app/package.json ./
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/dist ./dist

# No correr como root dentro del contenedor
USER node

EXPOSE 3000
CMD ["node", "dist/main.js"]
