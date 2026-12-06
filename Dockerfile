
# Imagen de Node.js 22 para producción
FROM node:22-bookworm-slim

WORKDIR /app

# Instalar herramientas necesarias para compilar better-sqlite3
RUN apt-get update && apt-get install -y --no-install-recommends \
    python3 \
    make \
    g++ \
    && rm -rf /var/lib/apt/lists/*

# Copiar manifiestos de dependencias
COPY package.json package-lock.json ./

# Instalar dependencias de producción
RUN npm ci --omit=dev

# Copiar archivos de la aplicación
COPY src ./src
COPY public ./public

# Crear carpeta para la base de datos
RUN mkdir -p /app/data && chown -R node:node /app

ENV PORT=3000
ENV DB_PATH=/app/data/tareas.db

EXPOSE 3000

# Ejecutar con usuario sin privilegios
USER node

# Comprobar el estado de la aplicación
HEALTHCHECK --interval=30s --timeout=3s \
  CMD node -e "require('http').get('http://localhost:3000/health', r => process.exit(r.statusCode === 200 ? 0 : 1)).on('error', () => process.exit(1))"

CMD ["node", "src/server.js"]
