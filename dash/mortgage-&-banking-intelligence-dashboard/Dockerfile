FROM node:20-slim

WORKDIR /dashboard_Banking_EU_FR_IND

# Copy package files
COPY package.json package-lock.json* ./

# Install dependencies
RUN npm install

# Copy app files
COPY . .

# Build the app
RUN npm run build

# Expose port 5173 (Vite default)
EXPOSE 5173

# Start the preview server
CMD ["npm", "run", "preview"]