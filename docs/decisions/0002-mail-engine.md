# 0002: Mail engine

Date: 2026-12-05. Status: accepted (decided by Mohan).

## Decision

Launch on a pool of mailcow-dockerized servers, one or more tenants per server. Review the
engine at about 20,000 mailboxes, with Stalwart as the main alternative.

## Consequence

The web and mobile apps never talk to mailcow directly. All mail access goes through the
Mail API and all provisioning through the Platform API, so changing the engine later does
not change the apps.
