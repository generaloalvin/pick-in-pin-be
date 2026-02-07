# Multi-stage Dockerfile for NestJS
# Usage:
#   Development: docker build --target development -t pick-on-pin:dev .
#   Production:  docker build --target production -t pick-on-pin:prod .
#                (or simply: docker build -t pick-on-pin .)

# Stage 1: Dependencies
FROM node:24-alpine AS base

# Install build dependencies for native modules (better-sqlite3)
RUN apk add --no-cache python3 make g++

# Set working directory
WORKDIR /app

# Copy package files
COPY package.json yarn.lock ./

# Stage 2: Development
FROM base AS development

# Install all dependencies (including devDependencies)
RUN yarn install

# Copy source code
COPY . .

# Expose the application port
EXPOSE 3000

# Set Node environment
ENV NODE_ENV=development

# Start the application in development mode with watch
CMD ["yarn", "start:dev"]

# Stage 3: Build
FROM base AS builder

# Install dependencies
RUN yarn install --frozen-lockfile

# Copy source code
COPY . .

# Build the application
RUN yarn build

# Stage 4: Production
FROM node:24-alpine AS production

# Install build dependencies for native modules (better-sqlite3)
RUN apk add --no-cache python3 make g++

# Set working directory
WORKDIR /app

# Copy package files
COPY package.json yarn.lock ./

# Install only production dependencies
RUN yarn install --frozen-lockfile --production && yarn cache clean

# Copy built application from builder stage
COPY --from=builder /app/dist ./dist

# Expose the application port
EXPOSE 3000

# Set Node environment
ENV NODE_ENV=production

# Start the application
CMD ["node", "dist/main"]
