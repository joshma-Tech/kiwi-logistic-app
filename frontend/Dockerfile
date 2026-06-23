# =============================================================
# Frontend Dockerfile — React + Vite (development mode)
# =============================================================

# Start from the official Node.js 20 image (LTS)
FROM node:20-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy package.json first for layer caching
COPY package.json ./

# Install dependencies
RUN npm install

# Copy the rest of the frontend source code
COPY . .

# Expose port 5173 (Vite default)
EXPOSE 5173

# Start Vite development server
CMD ["npm", "run", "dev"]
