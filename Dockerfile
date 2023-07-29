FROM node:18.14.2-alpine3.17

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm install react-tilt
RUN npm install
RUN npm ci --save --legacy-peer-deps  react-tilt

COPY . .

EXPOSE 4200

CMD [ "npm", "start" ]