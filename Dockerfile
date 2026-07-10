FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY . .

ENV NODE_ENV=production
ENV IN_DOCKER=true

EXPOSE 3000

CMD [ "npm", "run", "start" ]