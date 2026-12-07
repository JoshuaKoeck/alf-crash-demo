# Made by `alf launch` for a Node.js app. It's an ordinary Dockerfile: change what you like,
# and Alf builds what it says.
FROM node:24-slim
WORKDIR /app
ENV HUSKY=0
# The packages first, so they're installed again only when they change.
COPY package.json ./
RUN npm install
COPY . .
ENV NODE_ENV=production PORT=3000
EXPOSE 3000
CMD ["npm", "start"]
