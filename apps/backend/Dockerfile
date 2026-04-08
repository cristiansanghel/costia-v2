FROM node:20-alpine
WORKDIR /app

COPY package.json ./
COPY apps/backend/package.json ./apps/backend/
COPY apps/frontend/package.json ./apps/frontend/
COPY apps/worker/package.json ./apps/worker/
COPY packages/types/package.json ./packages/types/
COPY packages/core/package.json ./packages/core/
COPY packages/utils/package.json ./packages/utils/

RUN npm install --workspaces

COPY . .

EXPOSE 3000
CMD ["npm", "run", "dev", "--workspace", "@costia/backend"]
