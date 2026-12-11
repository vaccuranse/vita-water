# VITA WATER LAB

Open technology for sustainable water access.

**v0.2.1 — research prototype.** [Open the web app](https://vaccuranse.github.io/vita-water/).

VITA records Afridev handpump screening observations in English or Russian. Reports can be saved on-device and exported as JSON. Training and unverified field records are separate. A versioned service worker is designed to cache the app for offline navigation after successful online setup.

This is not a water safety test, a repair authorization, or a validated field diagnostic. Do not operate unsafe pumps. Other models are not supported. No AI prediction is implemented.

## Development
Open index.html in a browser; offline service worker requires HTTPS or localhost. Run regression tests with `node tests.cjs` (Node 18+, no dependencies). Do not publish personal or sensitive data.

## Documentation
- [Evidence and limitations](RESEARCH.md)
- [Field validation protocol](FIELD_PROTOCOL.md)
- [Draft partner outreach](PARTNERSHIP.md)

## Next milestone
Co-design with a local water service partner; validate repeatability and usefulness on actual Afridev pumps before expanding to additional models. No partner or field results are claimed.

The repository is public; an explicit software license has not yet been selected by its owner.
