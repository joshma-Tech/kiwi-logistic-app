# =============================================================
# Backend Dockerfile — Node.js + Express
# =============================================================

# Start from the official Node.js 20 image (LTS)
FROM node:20-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy package.json first — Docker caches this layer
# so npm install only re-runs when dependencies change
COPY package.json ./

# Install dependencies
RUN npm install

# Copy the rest of the backend source code
COPY . .

# Expose port 3000
EXPOSE 3000

# Start the Express server
CMD ["node", "src/index.js"]
