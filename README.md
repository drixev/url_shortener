# URL Shortener 

## Overview 
A small url shortener project with Node JS + ORM + Queue + Redis

## Details

- Professional Setup -- TypeScript, Jest, Variables de entorno, Docker
- ORM -- Prisma with migrations and indexs
- Singleton for Prisma and Redis
- Core workflow - Create URL and redirect
- Cache-aside with Redis
- Queue of clicks with BullMQ
- Auth with JWT - register, login and middleware
- Analytics with Prisma agregation
- Export CSV with streams
- Rate limiter
- Centralized error handling (global error handler)
- Graceful shutdown
- Tests with supertest

## Workflow

User -> register/login -> create url short -> shared and user url short -> core redirect and save log -> redirect is saved with the workers in the db using queue. 

## Tech Stack 

Node.js - TypeScript - Express - Prisma - PostgreSQL - Redis - BullMQ - JWT - Zod

## Architecture
```bash
POST /urls -> validate -> DB -> response
GET /:code -> Redis cache -> DB > response > queue click
Worker -> process click -> DB

```

## Gettings Started
```bash
git clone ...
npm install
cp .env.example .env
docker compose up -d | npm run init:docker
npx prisma migrate dev | npm run prisma:migrate
npm run dev

```

