# Growth Spot

Growth Spot is a bilingual web studio site. This repository contains the initial Next.js application. It has no production deployment configuration.

## Local development

Use Node.js 24 LTS and npm. The initial pages require no environment variables, database or SMTP access.

1. Run `npm install` for the first installation. Review and commit the resulting `package-lock.json`. Use `npm ci` once the lockfile is available.
2. Run `npm run dev` and open [Russian](http://localhost:3000/ru/) or [English](http://localhost:3000/en/).
3. Use `npm run build` followed by `npm start` for a local production build.

## Repository status

The App Router uses TypeScript and Tailwind CSS v4. The root temporarily redirects to `/ru/`. The two localized pages include the introduction, language switcher and direct contact links. The contact panel temporarily occupies the space reserved for the architecture demo.

The rest of the homepage, request form, legal routes, account and admin areas are pending. Add shadcn/ui with the first shared UI component and Prisma/PostgreSQL when a feature needs persistent data.

The repository is public. The `private` flag in `package.json` prevents accidental npm publication. Treat committed files, history and workflow logs as public.

## Security baseline

- Keep real environment files, private uploads, database exports, logs, and keys out of Git.
- Use `.env.example` only as a template with safe placeholders.
- Keep secrets in server-only configuration; never use `NEXT_PUBLIC_` for secrets.
- `public/` is for assets that may be served to every visitor. Client uploads and internal documents require private storage and authorization.
- Review staged file names and diffs before any push.

See [repository security guidance](docs/security/public-repository.md) and [architecture outline](docs/architecture/overview.md).
