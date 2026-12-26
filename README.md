# Jhilik Collection

Jhilik Collection is a planned fashion e-commerce storefront for fabrics, lace and trims, two/three-piece sets, apparel, and customizable gifts. The repository currently contains the Next.js foundation, the normalized Prisma commerce schema, and the phased delivery plan.

## Stack

- Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4
- PostgreSQL and Prisma ORM 7
- pnpm 12

## Local setup

Requirements: a Prisma-supported Node.js version, pnpm, and PostgreSQL.

```bash
pnpm install
Copy-Item .env.example .env
pnpm db:validate
pnpm db:generate
pnpm dev
```

Update `DATABASE_URL` in `.env` for your PostgreSQL instance. The schema is ready, but an initial migration and seed file should be created in the foundation phase after the team approves the taxonomy and deployment database.

Open [http://localhost:3000](http://localhost:3000) after starting the development server.

## Useful commands

```bash
pnpm dev
pnpm lint
pnpm build
pnpm db:format
pnpm db:validate
pnpm db:generate
pnpm db:migrate --name <migration-name>
pnpm db:studio
```

## Project documentation

- [Build and delivery plan](docs/PROJECT_PLAN.md)
- [Prisma schema](prisma/schema.prisma)
- [Agent and contributor rules](AGENTS.md)
- Source requirements and design references are stored in `assets/`.

Do not commit `.env` files, generated Prisma client output, credentials, or customer data.
