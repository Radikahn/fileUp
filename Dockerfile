FROM oven/bun:latest

WORKDIR /app

COPY package.json ./
COPY bun.lock ./
COPY *.ts ./
RUN mkdir upload

RUN bun install

ENTRYPOINT [ "bun", "index.ts" ]
