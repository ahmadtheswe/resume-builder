This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Prisma Setup

Make sure to set up your database connection in the `.env` file before running migrations.

Initialize Prisma in your project if you haven't done so:

```bash
npx prisma init
```

## Prisma Migrations

To create a new migration after changing the Prisma schema, run:

```bash
npm run migrate:local
# or
yarn migrate:local
# or
pnpm migrate:local
# or
bun migrate:local
```

To apply migrations to the database, run:

```bash
npm run migrate:deploy
# or
yarn migrate:deploy
# or
pnpm migrate:deploy
# or
bun migrate:deploy
```

To apply migrations and generate Prisma Client, run:

```bash
npm run migrate:dev
# or
yarn migrate:dev
# or
pnpm migrate:dev
# or
bun migrate:dev
```
