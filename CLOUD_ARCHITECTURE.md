# VITA CLOUD — architecture draft 0.1

Status: not deployed. The public GitHub Pages application is static and has no authentication or centralized database. Do not upload pilot records to public GitHub issues, repositories or pages.

## Proposed server architecture
HTTPS client → authenticated API → PostgreSQL → encrypted restricted backups.
Keep the existing local-first workflow; synchronization is explicit and opt-in per partner. Never place service credentials in browser code. Use an organization-specific tenant and server-verified membership on every request. Default deny, no public data access, no cross-tenant access.

## Proposed data contract
Organizations, members, water points (partner codes, coarse coordinates only), immutable observations, maintenance events linked to observations, consent/data-sharing approvals, and audit records. Keep training separate from field observations. Do not treat user-entered status as independently verified evidence. No personal names or precise household coordinates in public output.

## Sync
Client generates stable UUIDs and sends an idempotency key. Server validates payload size, schema, site/tenant relationship, provenance, references, and timestamps; recomputes screening flags with a versioned rule set; rejects invalid or duplicate conflicting writes. Use append-only observation records and explicit correction events. Site metadata uses a version and conditional update; conflicts are visible, never silently overwritten. No background upload until partner opts in.

## Access and operations
- Viewer: permitted organization reports only.
- Field recorder: append observations at assigned sites.
- Mechanic: append maintenance events, not certification of safe water.
- Organization administrator: manages membership, site metadata and authorized exports.
- Independent reviewer: separate review events; no alteration of raw observations.
- Audit records: server-generated actor and timestamp, without raw sensitive payloads.
- Encryption in transit and at rest, restricted backup access, retention/deletion policy agreed with local partner, incident response and restoration tests.

## Implementation gates
1. Select hosting and data residency with partners; confirm budget, controller/processor responsibilities and terms.
2. Implement authentication, roles, membership checks, row-level tenant isolation, rate limits and validated endpoints. SQL in cloud/schema.sql is a draft foundation, not a secure deployable server.
3. Test cross-tenant isolation, revoked membership, invalid references, replay, conflict handling and backup recovery.
4. Obtain explicit agreement before storing real data; test using synthetic tenants only until then.
5. Integrate with partner systems using agreed export/API formats rather than duplicating their databases.

No hosted service, user accounts, live synchronization or production security verification are claimed.
