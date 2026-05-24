FROM node:20-alpine

WORKDIR /app

# Install only production deps (cached layer if package files unchanged)
COPY package*.json ./
RUN npm install --omit=dev

# Copy backend source
COPY api.js dbconfig.js dboperations.js produto.js ./

EXPOSE 3000
CMD ["node", "api.js"]
