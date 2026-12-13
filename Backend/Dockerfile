# 1. Use Node.js as the base image
FROM node:22-alpine

# 2. Set the working directory inside the container
WORKDIR /app

# 3. Copy package files
COPY package*.json ./

# 4. Install production dependencies
RUN npm ci --omit=dev

# 5. Copy the remaining backend code
COPY . .

# 6. Tell Docker which port the application uses
EXPOSE 3000

# 7. Start the backend
CMD ["npm", "start"]