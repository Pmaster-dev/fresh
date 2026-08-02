# MBTQ Fresh

MBTQ Fresh is a modern Fresh 2.0 starter focused on accessible product surfaces,
Deno-native workflows, and framework-agnostic interface ideas that can be
adapted beyond the default demo.

## Positioning

- **Fresh-first**: built on Fresh 2.0 with file-based routing and islands
- **Framework-agnostic direction**: the content and UI patterns are
  intentionally portable to other component-driven stacks
- **Accessibility-aware**: visual hierarchy, readable contrast, and clean
  information architecture
- **Deno-native**: local development and builds run through Deno tasks

## Suggested GitHub metadata

These settings are managed in the GitHub repository UI rather than in this
clone.

### Repository description

> Fresh-first, framework-agnostic starter for accessible product interfaces on
> Deno. Includes a sleek landing page snapshot, SEO-ready app shell, and modern
> UI foundations for MBTQ experiments.

### Repository topics

- fresh
- deno
- preact
- framework-agnostic
- accessibility-first
- seo
- landing-page
- ui-starter
- islands-architecture
- deno-deploy
- vite-friendly
- typescript

## Site metadata implemented in this repo

The app shell includes:

- primary SEO description
- Open Graph metadata
- Twitter card metadata
- robots, author, theme color, and application name tags
- structured data describing the site as a web application starter

## Local usage

Install Deno, then run:

```sh
deno task dev
```

Other built-in tasks:

```sh
deno task check
deno task build
deno task start
deno task edge:gateway
deno task edge:auth
deno task edge:ai
```

## Edge services for Deno Deploy

This repo now includes deploy-ready edge entrypoints under
`/home/runner/work/fresh/fresh/edge`:

- `/home/runner/work/fresh/fresh/edge/pinksync/mod.ts` — gateway service with
  `/health`, `/auth/*`, and `/ai/*` routing
- `/home/runner/work/fresh/fresh/edge/deafauth/mod.ts` — auth proxy with
  Zod-validated login, signup, and verify payloads
- `/home/runner/work/fresh/fresh/edge/ai/mod.ts` — AI router with in-memory rate
  limiting and upstream proxying

### Environment variables

Shared:

- `PORT`
- `SERVICE_NAME`
- `CORS_ALLOW_ORIGIN`

Gateway:

- `AUTH_SERVICE_URL`
- `AI_SERVICE_URL`
- `DENO_REGION` (optional display/diagnostic hint)

Auth:

- `AUTH_UPSTREAM_URL`

AI:

- `AI_UPSTREAM_URL`
- `RATE_LIMIT_MAX`
- `RATE_LIMIT_WINDOW_MS`

These services are designed to run locally with the Deno tasks above or as
separate Deno Deploy projects wired to real upstream providers via environment
variables.

## Repository structure

- `/home/runner/work/fresh/fresh/routes` — Fresh pages and app shell
- `/home/runner/work/fresh/fresh/islands` — interactive client islands
- `/home/runner/work/fresh/fresh/components` — shared UI components
- `/home/runner/work/fresh/fresh/edge` — Deno Deploy-oriented edge services
- `/home/runner/work/fresh/fresh/static` — global styles and static assets

## Notes

- GitHub topics, repository description, homepage URL, and social preview assets
  must be set in GitHub settings
- NPM package metadata is not applicable here because this repository does not
  currently include a `package.json`
