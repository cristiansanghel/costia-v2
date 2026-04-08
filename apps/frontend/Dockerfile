FROM node:20-alpine
WORKDIR /app

COPY package.json ./
COPY apps/frontend/package.json ./apps/frontend/
COPY packages/types/package.json ./packages/types/
COPY packages/core/package.json ./packages/core/
COPY packages/utils/package.json ./packages/utils/

RUN npm install --workspaces --include-workspace-root

COPY apps/frontend ./apps/frontend
COPY packages ./packages

EXPOSE 5173
CMD ["npm", "run", "dev", "--workspace=apps/frontend", "--", "--host"]