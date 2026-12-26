<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

# Jhilik Collection project guide

## Mission and sources of truth

Build the fashion e-commerce product described by the two PDFs in `assets/`. The business and delivery plan is `docs/PROJECT_PLAN.md`; the implemented relational model is `prisma/schema.prisma`. When a request conflicts with the PDFs, the explicit user request wins, then the project plan, then current code.

Before changing Next.js code, read the relevant installed guide under `node_modules/next/dist/docs/`. Before changing the data model, read the current Prisma schema, config, and migration history. Do not infer APIs from older framework versions.

## Stack and commands

- Use pnpm only; do not create npm or Yarn lockfiles.
- Runtime: Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4.
- Data: PostgreSQL, Prisma ORM 7, generated client at `src/generated/prisma`.
- Core checks: `pnpm lint`, `pnpm build`, `pnpm db:format`, `pnpm db:validate`, and `pnpm db:generate`.
- Migration workflow: edit `prisma/schema.prisma`, format, validate, generate, create a named migration with `pnpm db:migrate --name <name>`, inspect the SQL, then test it against a disposable database. Never edit an applied migration.
- Copy `.env.example` to `.env` for local work. Never commit credentials, production data, or customer information.

## Code organization

- Keep `src/app` focused on routing, layouts, metadata, loading/error boundaries, and request entry points.
- Put reusable UI in `src/components`, feature logic in `src/features/<feature>`, and infrastructure helpers in `src/lib`.
- Use route groups such as `(store)`, `(account)`, and `(admin)` when layouts differ without adding URL segments.
- Server Components are the default. Add `"use client"` only at the smallest interactive boundary.
- Prefer direct server-side data access for page rendering, Server Actions for first-party mutations, and Route Handlers for public APIs or external webhooks.
- Do not import Prisma into Client Components. Keep secrets, adapters, and database code in server-only modules.

## Commerce invariants

- Use `Decimal` for prices, totals, inventory, and order quantities. Do not persist money or yard measurements as JavaScript floats.
- Fabric/lace quantities may be fractional yards; apparel and gift products use piece or set steps. Validate `minOrderQuantity` and `quantityStep` on the server.
- Treat displayed prices, discounts, shipping, tax, stock, and order totals as untrusted input. Recalculate them inside the checkout transaction.
- Reserve/decrement inventory atomically and write an `InventoryMovement` for every stock change. Payment and courier webhook handlers must be idempotent.
- Preserve order item and address snapshots even when catalog products or saved addresses later change.
- Enforce role and ownership authorization inside each query/mutation; hiding a button is not authorization.
- Soft-delete customer/catalog records where history requires them. Never hard-delete records referenced by orders, payments, redemptions, or audit trails.

## Quality bar

- Validate external inputs at the server boundary and return typed, user-safe errors.
- Include loading, empty, error, and unavailable-stock states. Meet keyboard navigation, focus visibility, semantic HTML, color contrast, and useful image alt-text requirements.
- Use `next/image` and configured remote patterns for product media; provide responsive sizes and avoid layout shift.
- Add unit tests for pricing, unit steps, promotions, inventory, permissions, and state transitions; add integration tests for transactions/webhooks; add Playwright coverage for critical storefront/admin journeys.
- A change is complete only when relevant checks pass and the plan/README/schema documentation remains accurate.

## Scope discipline

- Follow `docs/PROJECT_PLAN.md` phase order unless the user reprioritizes it.
- Do not select payment, courier, tax, return, localization, or media providers without an explicit decision. Keep integrations behind narrow interfaces until chosen.
- Do not add a second database abstraction, global client-state library, or search service without a measured requirement.
- Keep generated Prisma client code out of Git; commit schema, config, migrations, and seed sources.
