# Public repository security

## What is public

Assume all committed content and Git history are public, including branches, tags, release assets, CI logs, and generated artifacts. Do not commit credentials, private customer files, production exports, unreviewed legal source material, or real personal/payment data in examples.

## Secret handling

- Keep real `.env*` files out of Git. `.env.example` may contain variable names and clearly fake placeholders only.
- Store production values in the deployment secret store. Server-only values must not use the `NEXT_PUBLIC_` prefix or enter client components, browser bundles, URLs, or logs.
- Do not paste credentials into issues, pull requests, commits, or documentation.
- Enable GitHub secret scanning and push protection for the public repository where available. Review alerts promptly.
- Before pushing, inspect `git status` and the staged diff for secrets, personal data, and unintended files.

If a credential is exposed, revoke or rotate it first. Removing the file from the latest commit does not remove it from Git history; clean the history only after rotation and assess copies, forks, and logs.

## Public and private files

- Use `public/` only for intentionally public site assets.
- Store client uploads and project documents outside `public/`; serve them only through an authenticated, authorized server path.
- Keep backups, database dumps, local storage, and exports outside the repository. `.gitignore` is a safeguard, not an access-control boundary.

## Sensitive flows

Validate input on the server, enforce session and role checks in server modules, rate-limit public endpoints, and verify webhook signatures before processing. Logs should omit secrets, full payment details, and unnecessary personal data.
