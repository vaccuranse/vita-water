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
