# VITA AI — dataset preparation 0.1

No trained classifier, real labeled samples or diagnostic performance claims.
The program dataset.cjs validates a local research manifest and creates a deterministic site-grouped split. It does not read or upload raw motion recordings, train a model, infer a fault, or accept synthetic examples as field evidence.

## Input
JSON array of recording metadata. Required fields: recording_id, site_code, pump_model (afridev or india_mark_ii), recorded_at (ISO timestamp with seconds and explicit Z or ±HH:MM offset; optional fractional seconds; valid calendar date, hours 00–23, no leap seconds), provenance (observed), permission (true), mechanic_reviewed (true), label (no_fault_observed, fault_observed or uncertain), features (finite nonnegative centered RMS, peak, event rate). Features must come from a consistent reviewed measurement protocol. Uncertain labels are excluded; exclusions are recorded. No personal data or exact locations. A manifest is a declaration, not independently authenticated evidence.

## Commands
Node.js 18+: node ai/dataset.cjs manifest.json split.json
Run node ai/dataset.cjs --test for synthetic regression checks.
Validation refuses duplicate recording IDs and conflicting site/model identity. All recordings from one site remain in one partition. Require at least 3 distinct sites and both labels in each partition; otherwise reject rather than fabricate a meaningful evaluation. Split is deterministic, not stratified; collect more sites if a class is missing.
Before training, obtain enough independently labeled pumps across environments. Use site-level evaluation, compare with simple baseline, report confusion matrices and uncertainty, review calibration and false negatives. Hold out a truly independent field evaluation. Do not use any experimental model to authorize operation or repairs.
