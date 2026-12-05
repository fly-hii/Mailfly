# 0001: Monorepo and stack

Date: 2026-12-05. Status: proposed.

## Decision

One pnpm + Turborepo monorepo holding the web app (Next.js), the mobile app (Expo / React
Native), the backend services (Node.js + Fastify, TypeScript), shared types, and infrastructure.

## Why

- One language (TypeScript) across web, mobile and backend, so 3 developers and their AI
  agents can work anywhere in the codebase.
- Shared types keep the apps and APIs in step.
- One CI pipeline and one place for agent rules (`CLAUDE.md`).
- Fastify is small and fast; the team can switch a service to NestJS later if it grows.
