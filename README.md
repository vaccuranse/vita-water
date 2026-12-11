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
