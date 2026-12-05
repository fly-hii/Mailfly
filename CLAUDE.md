# Mailfly: rules for AI coding agents

Mailfly is branded business email (and later chat, calls and meetings) for colleges,
businesses and corporates, built by Flyhii Solutions Private Limited. Read
`docs/architecture.md` before your first change.

## Repository layout

| Path | What it is |
| --- | --- |
| `apps/web` | Next.js web app: web mail, client and institution portal, admin console |
| `apps/mobile` | Expo (React Native) app for Android and iPhone |
| `services/mail-api` | Fastify service that reads and sends mail for the apps (IMAP/SMTP to mailcow), search, push |
| `services/platform-api` | Fastify service for tenants, plans, billing, bulk provisioning, mailcow REST API |
| `packages/shared` | Types shared by apps and services. No runtime dependencies |
| `packages/tsconfig` | Shared TypeScript settings |
| `infra/` | Terraform (Leafcloud/OpenStack), Ansible, local Docker services |
| `docs/` | Architecture and decision records |

Also read `apps/web/AGENTS.md` and `apps/mobile/AGENTS.md` before touching those apps:
Next.js and Expo change often, so check the versioned docs they point to instead of
relying on memory.

## Commands

```bash
pnpm install          # once, from the repo root
pnpm dev:deps         # start Postgres, Redis and a test mail server (Docker)
pnpm dev              # run everything in dev mode
pnpm test             # all tests
pnpm typecheck        # all type checks
pnpm lint             # all linters
pnpm --filter @mailfly/mail-api test   # one package
```

Run `pnpm typecheck` and `pnpm test` for every package you changed before opening a pull request.

## How to work

1. Work on one ticket at a time, on its own branch named `<type>/<ticket-id>-<short-name>`,
   for example `feat/M8-bulk-import`.
2. Read the ticket's acceptance criteria. If something is unclear, stop and ask instead of guessing.
3. Write tests with the code: unit tests for logic, an API test for every endpoint,
   and a Playwright or Maestro test for every user-facing flow.
4. Keep pull requests small (ideally under 400 changed lines) and describe what changed,
   how it was tested, and any follow-ups.
5. Match the existing style. Use TypeScript strict mode. No `any` without a comment explaining why.

## Hard rules (never break these)

- **Never commit secrets**: passwords, API keys, mailcow keys, Razorpay keys, signing keys,
  `.env` files, Terraform state or tfvars. Use `.env.example` with placeholders.
- **Never connect to production** servers or production mailcow. Use the local Docker
  services or staging.
- **Tenant isolation**: every Platform API or Mail API route that reads or changes a domain,
  mailbox or message must check that it belongs to the caller's tenant. Add a test proving
  another tenant is refused.
- **The mailcow API key is server-wide**: it stays inside `services/platform-api` on the
  server. Never send it to the web or mobile apps.
- **No mail sending loops or bulk sends** in code or tests against real servers.
- Don't add a new dependency without saying why in the pull request.
- Don't change `infra/` or CI workflows unless the ticket asks for it.

## Product context

- Main customers: colleges (thousands of student mailboxes per institution), then businesses,
  corporates and personal users.
- Mail engine: a pool of mailcow servers; each tenant lives on one server (`Tenant.mailServer`).
  The apps only talk to our APIs, never to mailcow directly, so the engine can change later.
- Hosting: Leafcloud (OpenStack, Amsterdam).
