# Working with AI coding agents

1. The ticket is the spec: what to build, API or screen shape, acceptance criteria, test cases.
2. The agent works on its own branch, writes code and tests, runs `pnpm typecheck` and
   `pnpm test`, and opens a pull request.
3. CI runs lint, type checks and tests on every pull request.
4. The owning developer reviews the diff, runs it locally, and asks for fixes.
   Developer 1 (tech lead) also reviews anything touching security, billing or mail delivery.
5. Merged code goes to staging; the PM tests it against the acceptance criteria.
6. Only the tech lead deploys to production, after Mohan's sign-off.

Agents never receive production passwords, keys or server access.
