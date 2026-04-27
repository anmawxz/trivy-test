# Intentionally using an outdated base image with known vulnerabilities
FROM node:14-alpine

# Intentionally NOT creating a non-root user (runs as root by default)
WORKDIR /app

# Copying package definitions
COPY package*.json ./

# Avoiding npm ci here for demo simplicity, using npm install
RUN npm install

# Copy application files
COPY . .

EXPOSE 3000

CMD ["node", "index.js"]
