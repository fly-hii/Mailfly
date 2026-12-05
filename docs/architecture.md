# Mailfly architecture

Full product and project plan: the "Mailfly: product and project plan" doc shared with the team.

## Layers

1. **Apps** (what users see): `apps/web` (web mail, portals, admin console) and `apps/mobile`.
2. **Our services** (all business logic): `services/platform-api` and `services/mail-api`,
   behind one login (Keycloak, planned).
3. **Open source engines**: a pool of mailcow servers for mail. Later: Matrix Synapse (chat)
   and LiveKit (calls and meetings).

Users and apps only talk to our services. Services talk to the engines.

## Mail flow

- **Reading:** app → Mail API → IMAP (ImapFlow) → mailcow server that hosts the tenant.
- **Sending:** app → Mail API → SMTP submission → mailcow → internet (or Amazon SES relay).
- **New mail push:** Mail API keeps IMAP IDLE connections and sends push notifications
  through Firebase (Android) and Apple Push (iPhone).
- **Provisioning:** portal → Platform API → mailcow REST API (domains, mailboxes, aliases,
  quotas, DKIM).

## Scale

One mailcow server is expected to hold about 5,000 to 10,000 mostly idle student mailboxes
(to be load-tested). New tenants are placed on a server with room. The engine is reviewed
at about 20,000 mailboxes (see `docs/decisions/0002-mail-engine.md`).
