# VITA WATER LAB — 1.0.0 pilot software

Open technology for sustainable water access.

[Open the web application](https://vaccuranse.github.io/vita-water/). This release is a **research and field-pilot software milestone, not a validated production water-service system**.

## Included
- Separate screening profiles for Afridev and standard India Mark II, with unsupported models restricted to observations.
- English and Russian interfaces, local screening journal and explicit training / observed provenance.
- Local registry of water-point codes with optional whole-degree coordinates and a schematic coordinate grid.
- Maintenance event log and evidence-linked follow-up screening (not independent repair certification).
- Descriptive features from single-channel numeric sensor CSV; no trained AI.
- Local analytics, JSON report export, full workspace backup and validated restore. Versioned HTTPS service-worker cache for offline navigation after setup.
- Reproducible tests and pilot documentation.

## Run
Open index.html in a browser; offline service worker requires HTTPS or localhost. Run `node tests.cjs` (Node 18+, no dependencies). 45 deterministic regression cases passed in JavaScript execution; browser behavior and field use remain to be verified.

## Documentation
- [Evidence and limitations](RESEARCH.md)
- [Field validation protocol](FIELD_PROTOCOL.md)
- [Partner outreach draft](PARTNERSHIP.md)
- [Release and readiness checklist](RELEASE_1.0.md)

No confirmed field partner, external dataset integration, central database, water-quality testing or verified impact. Do not operate unsafe pumps. Do not publish personal or sensitive records. The repository is public; no explicit software license has yet been selected by its owner.

## 2.0 preview modules
- [VITA ATLAS](https://vaccuranse.github.io/vita-water/atlas.html): WPdx+ API request (up to 5,000 recent records, external connection not verified) and CSV import, latest dated observation per WPdx ID, regional summaries, source and date provenance, and JSON export. Historical water availability is not live functionality or potability. No actual dataset imported during development; tests use synthetic records. Run `node atlas-tests.cjs` (18 deterministic cases).
- [VITA FIELD](https://vaccuranse.github.io/vita-water/field.html): self-reported pilot checklist, JSON export and reference directory. No certification or permission implied.
- Remaining: real-device and live data validation, sensor collection and labeled dataset, integration agreement with existing platforms, backend/permissions, license selection, funding and local partner approval. No field trials or impact claims.

## 2.0 preview update 2
- [VITA SENSOR](https://vaccuranse.github.io/vita-water/sensor.html): explicit smartphone motion permission, timed recordings of acceleration with and without gravity, timing-gap statistics and timestamped JSON/CSV exports. No microphone or GPS, no fault classifier. 18 deterministic sensor cases passed; physical phone permission, event delivery and recording not yet tested. [Bench protocol](SENSOR_PROTOCOL.md). Run `node sensor-tests.cjs`.
- Offline cache now includes all four app pages; real-device offline acceptance remains outstanding. Online WPdx data loading requires a connection. Imported and recorded sensor data are not automatically cached or backed up.
- Cumulative deterministic checks: 81 (45 Water Lab, 18 Atlas, 18 Sensor), not physical device or field tests.

## 2.0 preview update 3
- [VITA REPAIR](https://vaccuranse.github.io/vita-water/repair.html): six generic component categories, symptom search, mechanic reference links and local parts-request JSON; no part numbers, verified compatibility, prices or repair instructions.
- [VITA ACADEMY](https://vaccuranse.github.io/vita-water/academy.html): five introductory research lessons and a five-question knowledge check; not professional certification.
- [VITA FUND](https://vaccuranse.github.io/vita-water/fund.html): local itemized estimate calculator with explicit currency, contingency and JSON export; no payments or fundraising. Run `node fund-tests.cjs` (8 deterministic tests).
- [VITA CLOUD architecture](CLOUD_ARCHITECTURE.md) and [draft PostgreSQL schema](cloud/schema.sql): tenant-aware relational structure and default-deny RLS with no permissive policies. Not deployed, not executed against a PostgreSQL server; authenticated API, actual RLS policies and security tests remain required.
- [VITA AI dataset preparation](AI_DATASET.md): local manifest validation, consent/provenance checks, duplicate detection and site-grouped split. Run `node ai/dataset.cjs --test` (13 synthetic cases); no trained model or real labeled samples.
- Seven browser pages are included in offline cache; physical device and full browser acceptance testing still required.
- Cumulative deterministic checks: 102 (45 Water Lab, 18 Atlas, 18 Sensor, 8 budget, 13 AI dataset); these do not test physical hardware, actual data services or production security.

## 3.0 preview 1 — unified portal
- [Open the portal](https://vaccuranse.github.io/vita-water/portal.html): navigation to seven pilot tools, cloud architecture and AI preparation, with English, Russian, French and Swahili portal text. Individual tools are not all translated; French and Swahili require local review.
- PWA manifest and SVG icon, standalone display, mobile installation instructions and versioned offline cache for nine pages plus install assets. Actual installation and offline use on physical devices remain unverified.
- [Browser status](https://vaccuranse.github.io/vita-water/status.html): local storage probe, network indicator, motion API availability and cache entry check.
- GitHub Actions regression workflow and static portal checks: `node portal-tests.cjs`. CI execution status is tracked in Actions; syntax and static checks do not replace browser and field validation.
- Existing Water Lab entry point and local storage are retained for compatibility. No hosted cloud, trained model, new field records, verified repairs or funding.

## Product readiness and live integration checks (11 December 2026)
- Product-readiness PR #2 merged after regression and Chromium acceptance succeeded (runs 48717144117 and 48717144133). The suite uses a mobile viewport and synthetic fixtures, including local persistence, stale-tab protection, backup/restore and offline navigation. This is not physical device acceptance.
- WPdx server-side live check run 48718100061 retrieved 20 actual Ugandan records, all with valid dated distinct IDs. This sample is not a census or evidence of current water safety.
- Daily WPdx integration workflow now includes a real Chromium request using the Atlas UI and validates the aggregate JSON export; the [20 December 2026 run](https://github.com/vaccuranse/vita-water/actions/runs/50624467919) passed both the server-side live check and the Chromium live request/export check. This verifies the integration at that time, not physical-device acceptance or current water safety. No external records are republished by this check.
