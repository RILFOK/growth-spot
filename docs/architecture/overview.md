# Architecture outline

Keep the first release as one Next.js application. Add files when a feature exists; do not create empty folders just to mirror a proposed tree.

## Current routes

The route group `(public)` has no URL segment. The root layout in `src/app/(public)/[lang]/` sets the document language. Only `ru` and `en` are generated. The home pages share one template and use the alias `@/*` for `src/*`. The app uses trailing slashes. Review slash handling before introducing APIs or webhooks that cannot follow redirects.

The supplied homepage links to `#top`, `#services`, `#projects`, `#approach`, `#process`, `#about`, `#faq` and `#contacts`. Only `#top` and `#contacts` exist in this starter. Restore each navigation link with its section.

The six legal destinations under `/legal/` are `offer`, `privacy`, `consent`, `payment`, `cookies` and `requisites`. None is implemented here. Both reference versions have matching document data and different presentation. Confirm the approved version, language paths and compatibility with existing URLs before adding routes. Replace the prototype's relative HTML backlink with the corresponding localized home link. Keep draft documents out of the public app and repository.

## Placement as the site grows

- `src/app/`: App Router pages and route handlers. Route groups may separate public, account, and admin areas without changing public URLs.
- `src/components/`: reusable interface components grouped by public, account, admin, and shared UI.
- `src/features/`: domain behavior for clients, orders, services, payments, acts, and NPD as those features are implemented.
- `src/server/`: server-only authentication, database access, security checks, billing, and private storage adapters.
- `src/shared/`: small utilities and types that are safe to share across server and client code.
- `prisma/`: PostgreSQL schema and migrations.
- `public/`: only assets intentionally available to every visitor.
- `docs/`: architecture, security, operations, and approved legal material.

## Boundaries

Keep authorization and sensitive data access on the server. Client uploads belong in private storage and require authorization before download. Public routes and APIs must validate input and apply suitable abuse limits.

When billing is implemented, keep domain logic separate from provider adapters. Design for idempotent operations, retries, reconciliation, and an audit trail; do not place provider calls in page components. This outline does not implement billing or connect to a provider.

Place request handlers under `src/app/api/` as needed. Public submissions require validation and rate limits. Webhooks require signature verification against the raw payload. Internal handlers and protected pages must check the session, role and access to the requested resource on the server. Route groups alone do not enforce permissions.
