# -------- DEPS STAGE --------
FROM node:22-alpine AS deps

WORKDIR /app

# Copy only the lockfile and package.json first (for better caching)
COPY package.json yarn.lock ./

# Install all dependencies
RUN yarn install --frozen-lockfile


# -------- BUILDER STAGE --------
FROM node:22-alpine AS builder

WORKDIR /app

# Copy installed dependencies
COPY --from=deps /app/node_modules ./node_modules

# Copy the rest of the app code
COPY . .

# Build the app
RUN yarn build


# -------- PRODUCTION STAGE --------
FROM node:22-alpine AS production

WORKDIR /app

# Copy only production files
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/yarn.lock ./yarn.lock
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/static ./static

ENV NODE_ENV=production

USER node

CMD ["node", "dist/src/main.js"]


# -------- DEVELOPMENT STAGE --------
FROM node:22-alpine AS development

WORKDIR /app

# Copy dependencies
COPY --from=deps /app/node_modules ./node_modules

# Copy source code
COPY . .

ENV NODE_ENV=development

EXPOSE 3000

# Start development server
CMD ["yarn", "start:dev"]