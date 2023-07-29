FROM node:18.14.2-alpine3.17

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm install --save --legacy-peer-deps  react-tilt
RUN npm ci --save --legacy-peer-deps  react-tilt

COPY . .

EXPOSE 4200

CMD [ "npm", "start" ]