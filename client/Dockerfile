FROM node:26.14.0

WORKDIR /temp
COPY . .

RUN npm i
RUN npm run build

RUN mv /temp/dist/client /

RUN rm -rf /temp/*

WORKDIR client/

CMD ["node", "server/server.mjs"]