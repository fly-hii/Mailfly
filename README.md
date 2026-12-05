# Mailfly

Branded business email for colleges, businesses and corporates, with web and mobile apps.
Chat, calls and meetings come later. Built by Flyhii Solutions Private Limited on open
source engines (mailcow for mail).

## Getting started

Requirements: Node.js 22, pnpm 10, Docker.

```bash
pnpm install
cp .env.example .env
pnpm dev:deps     # Postgres, Redis and a local test mail server
pnpm dev          # web on :3000, platform-api on :4000, mail-api on :4100
```

## What's where

- `apps/web`: web mail, client and institution portal, admin console (Next.js)
- `apps/mobile`: Android and iPhone app (Expo)
- `services/mail-api`: reading and sending mail for the apps
- `services/platform-api`: tenants, billing, provisioning, mailcow integration
- `packages/`: shared types and TypeScript settings
- `infra/`: Leafcloud Terraform, Ansible, local Docker services
- `docs/`: architecture, decisions, how we work with AI agents

AI coding agents: read [`CLAUDE.md`](CLAUDE.md) first.
