FROM node:22-slim

ENV NODE_ENV=production \
    PORT=8080

WORKDIR /app

COPY package.json package-lock.json ./
COPY src ./src
COPY node_modules ./node_modules

EXPOSE 8080

CMD ["node", "src/index.js"]
