# Jhilik Collection E-commerce Build Plan

## 1. Product vision and scope

Build a mobile-first fashion and creative-gift storefront for Bangladesh. The first release must support fabrics and lace sold by fractional yards, apparel and dress sets sold by set or piece, ready-made clothing sold by piece, and personalized gift products. The visual direction follows the supplied red, cream, and black concept while prioritizing fast product discovery and a short checkout.

The source PDFs define these primary catalog families:

- Fabrics, including cotton, georgette, satin, net, linen, crepe, organza, chiffon, silk, velvet, lawn, printed, embroidered, and batik.
- Laces and trims, including embroidered, net, cotton, crochet, guipure, floral, scalloped, sequin, pearl/beaded, bridal, decorative, borders, ribbons, and edging.
- Two-piece and three-piece collections, with material/design subcategories.
- Apparel for women, men, and children.
- Gifty products and creative services, including personal branding, institutional work, print/publication, custom merchandise, art, painting, and decor.

## 2. Architecture decisions

- Framework: Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS 4.
- Database: PostgreSQL with Prisma ORM 7. PostgreSQL is selected for transactions, decimal quantities/prices, relational integrity, indexing, and mature hosted options.
- Rendering: Server Components by default. Use Client Components only for interactive controls such as filters, cart quantity controls, image galleries, and admin forms.
- Mutations: Server Actions for first-party form workflows; Route Handlers for payment, courier, authentication, and webhook integrations.
- Money and stock: store money as `Decimal(12,2)` and quantities as `Decimal(...,3)`. Never use JavaScript floating-point values for persisted totals or yard measurements.
- Media: store metadata and URLs in PostgreSQL; keep binary images in an object storage/image CDN.
- Authentication: customer, staff, and admin roles, server-side authorization on every mutation, and revocable database sessions.
- Search: begin with indexed PostgreSQL catalog queries; add a dedicated search service only after measured need.

## 3. Proposed application structure

```text
src/
  app/
    (store)/
      page.tsx
      shop/[[...slug]]/page.tsx
      product/[slug]/page.tsx
      cart/page.tsx
      checkout/page.tsx
      search/page.tsx
    (account)/account/...
    (admin)/admin/...
    api/webhooks/...
  components/
    ui/
    catalog/
    cart/
    checkout/
  features/
    auth/
    catalog/
    inventory/
    orders/
    promotions/
    content/
  lib/
    db.ts
    auth.ts
    money.ts
    validation.ts
  generated/prisma/       # generated; ignored by Git
prisma/
  schema.prisma
  migrations/
  seed.ts
```

Route groups organize layouts without changing URLs. Keep route files thin; business rules belong in `src/features/*` services and must not be duplicated in React components.

## 4. Data model coverage

The Prisma schema implements:

- Recursive categories and many-to-many product placement.
- Product variants, filterable attributes, color swatches, media, related products, and configurable personalization fields.
- Exact unit handling for yard, piece, and set products, including minimum order quantities and fractional steps.
- Inventory balances, reservations, low-stock thresholds, backorders, and an auditable movement ledger.
- Guest and customer carts, wishlists, accounts, sessions, addresses, reviews, and order history.
- Immutable order item/address snapshots, payments, shipments, tracking, returns/refunds statuses, and customer/internal notes.
- Scheduled automatic or code-based promotions scoped to products/categories with usage tracking.
- Banners, pages, announcements, and newsletter subscriptions for content management.

Application services must enforce invariants that a relational schema alone cannot fully express: `compareAtPrice >= price`, rating is 1-5, end dates follow start dates, quantities follow each variant's step/minimum, totals equal their lines, and only one default variant/default address exists per scope.

## 5. Delivery phases

### Phase 0 - foundation

- Approve the information architecture, category seed data, brand assets, and mobile/desktop designs.
- Provision development/staging PostgreSQL, object storage, email, payment, and courier sandbox accounts.
- Add automated formatting, linting, type checking, unit tests, and preview deployments.
- Implement Prisma client setup, migrations, seed data, structured logging, error reporting, and environment validation.

Exit criteria: a new developer can install dependencies, migrate/seed a blank database, run the app, and pass CI from the README.

### Phase 1 - catalog and storefront

- Build the shared shell, header, search, footer, homepage sections, category navigation, and responsive design tokens.
- Build category/search result pages with filters for price, color, material, availability, newest, price, and popularity.
- Build product pages with gallery, unit/quantity selection, variant choice, stock message, personalization fields, and related products.
- Implement admin category, product, variant, attribute, media, and inventory workflows.
- Add metadata, canonical URLs, sitemap, robots, Open Graph images, structured product data, and accessible keyboard/focus behavior.

Exit criteria: staff can publish a product and a customer can discover the correct purchasable variant on mobile and desktop.

### Phase 2 - cart, identity, and checkout

- Implement guest cart persistence, sign-up/login, account profile, saved addresses, wishlist, and guest-to-user cart merge.
- Implement authoritative server-side pricing, promotion evaluation, stock reservation, shipping calculation, and checkout.
- Integrate the selected Bangladesh payment methods and cash on delivery behind a provider abstraction.
- Create order confirmation, transactional email/SMS, customer order history, and admin order management.
- Make payment/courier webhooks idempotent and retain raw provider references without storing sensitive payment credentials.

Exit criteria: a sandbox payment/COD order can be placed once, stock is reserved correctly, retries do not duplicate it, and the customer can track it.

### Phase 3 - fulfillment, promotions, and content

- Add picking/packing, shipment creation, tracking events, cancellation, return, and refund workflows.
- Add automatic sales, coupons, combo/seasonal campaign rules, banners, announcements, and editable policy/about pages.
- Add review moderation, newsletter integration, low-stock alerts, and operational dashboards.

Exit criteria: staff can operate the normal order lifecycle without direct database edits.

### Phase 4 - hardening and launch

- Run unit tests for pricing, decimal quantities, promotions, inventory reservations, authorization, and state transitions.
- Run integration tests for database transactions, payment/courier webhooks, and email jobs.
- Run Playwright journeys for discovery, yard ordering, personalization, checkout, account orders, and admin fulfillment.
- Complete accessibility, performance, SEO, security, backup/restore, observability, analytics, and load checks.
- Perform staging UAT with real catalog data, prepare rollback/runbooks, then launch gradually.

Exit criteria: no critical UAT defects, verified backups/restores, monitored checkout funnel, and documented incident/rollback ownership.

## 6. Initial backlog order

1. Database migration and seed taxonomy from the PDFs.
2. Prisma client, environment validation, auth/session foundation, and role guards.
3. Design tokens and shared responsive shell.
4. Admin category/product/variant/inventory CRUD.
5. Homepage, category, search, and product detail routes.
6. Cart and promotion engine.
7. Checkout, payment/COD, stock reservation, and order creation transaction.
8. Account, wishlist, address, and tracking pages.
9. Admin order/fulfillment, content, and promotions.
10. Full test suite, accessibility/performance pass, UAT, and launch.

## 7. Definition of done

A feature is done only when authorization and validation are server-side, loading/empty/error states exist, mobile and keyboard behavior is verified, relevant tests pass, structured logs exclude secrets and personal data, documentation is updated, and `pnpm lint`, tests, and `pnpm build` pass.

## 8. Decisions still required before checkout implementation

- Payment providers and whether cash on delivery is available everywhere.
- Courier provider, delivery zones/rates, and free-shipping rules.
- Guest checkout policy and required identity verification.
- Return/refund windows and whether cut fabric/lace or personalized goods are final sale.
- Tax/VAT display and invoice requirements.
- Bangla-only, English-only, or bilingual content for launch.
- Image storage/CDN and admin media workflow.
- Final source of truth for SKU conventions, starting stock, popularity ranking, and product review eligibility.
