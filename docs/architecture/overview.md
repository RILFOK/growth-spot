# Architecture outline

Keep the first release as one Next.js application. Add files when a feature exists; do not create empty folders just to mirror a proposed tree.

## Current routes

The route group `(public)` has no URL segment. The root layout in `src/app/(public)/[lang]/` sets the document language. Only `ru` and `en` are generated. The home pages share one template and use the alias `@/*` for `src/*`. The app uses trailing slashes. Review slash handling before introducing APIs or webhooks that cannot follow redirects.

The homepage has sections `#top`, `#services`, `#projects`, `#approach`, `#process`, `#about`, `#faq` and `#contacts`. Server components render localized markup. The browser modules under `src/features/home/` initialize the interactive controls once per document. Language changes and legal links use full navigation. Preserve this lifecycle or implement listener and animation cleanup before switching to client-side routing.

The localized legal index at `/{lang}/legal/` includes `offer`, `privacy`, `consent`, `payment`, `cookies` and `requisites`. Legacy paths under `/legal/` redirect to the Russian version. The v3 reader translates its interface while retaining the original Russian legal text. The loader filters by slug and draft status and passes only the selected document's entries to the browser. Review archived editions before public deployment. Content displayed on these pages is visible to visitors even when the source files are ignored by Git.

## Requests

The form posts to `/api/public/contact/` only when SMTP is configured. The handler checks submission origin, both consents, contact format, field lengths, attachment count, sizes, extensions and file signatures. Attachments are held in memory during the request. They never enter a public download directory. File signatures cannot establish that an attachment is safe to open.

The UI accepts up to five files of 25 MiB each. For email the server also caps total raw attachments at 15 MiB by default. Configure `SMTP_MAX_TOTAL_MIB` within the provider limit, allowing for MIME encoding. The API limits concurrent submissions and request volume per process. Configure per-client limits and request body limits at the trusted proxy before exposing the endpoint publicly.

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
