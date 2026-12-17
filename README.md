# Growth Spot

Growth Spot is a bilingual web studio site. This repository contains the initial Next.js application. It has no production deployment configuration.

## Local development

Use Node.js 24 LTS and npm. The initial pages require no environment variables, database or SMTP access.

1. Run `npm ci`.
2. Run `npm run dev` and open [Russian](http://localhost:3000/ru/) or [English](http://localhost:3000/en/).
3. To review a compiled build, stop the dev server, then run `npm run build` and `npm start`.

## Site

The site uses Next.js 16 App Router, TypeScript and Tailwind CSS v4. The root redirects temporarily to `/ru/`. The localized pages include all eight sections, five interactive project concepts, search, FAQ and the contact form. The customer portal and example catalogue are still previews. Fonts and the five fallback project photos are served locally.

## Local content and email

The public checkout omits the business profile and archived legal texts. The server reads localized profile fields from `private/profile.json` and falls back to the brand when absent. Supply only approved public fields. The legal reader requires `private/legal.json` at build time. It accepts a list of public documents from the v3 data format. Without it, document requests return 404. See [architecture](docs/architecture/overview.md) for routes and publication boundaries.

With SMTP unset, form validation and the summary run in the browser. The server returns 503 for direct submissions. To enable delivery, configure the SMTP variables listed in `.env.example` on the server. Use port 465 with TLS or 587 with STARTTLS. The destination is fixed by `SMTP_TO`. Confirm the inbox and attachment limits before enabling delivery.

The repository is public. The `private` flag in `package.json` prevents accidental npm publication. Treat committed files, history and workflow logs as public.

## Security baseline

- Keep real environment files, private uploads, database exports, logs, and keys out of Git.
- Use `.env.example` only as a template with safe placeholders.
- Keep secrets in server-only configuration; never use `NEXT_PUBLIC_` for secrets.
- `public/` is for assets that may be served to every visitor. Client uploads and internal documents require private storage and authorization.
- Review staged file names and diffs before any push.

See [repository security guidance](docs/security/public-repository.md) and [architecture outline](docs/architecture/overview.md).
