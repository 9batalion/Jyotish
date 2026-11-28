# Architecture decision log

## ADR-0001 — Static offline-first hosting (2026-11-28)
Status: ACCEPTED for technical spike.
Vite + React + TypeScript strict + HashRouter on GitHub Pages. No server/API, no collection of user data.

## ADR-0002 — Ephemeris licensing (2026-11-28)
Status: OPEN / BLOCKING public astronomical release.
Swiss Ephemeris and selected browser wrapper licences must be checked. Never ship Swiss Ephemeris binaries or data without a verified compatible license and notices. No fake positional output.

## ADR-0003 — Time and Jyotish conventions (2026-11-28)
Status: PROVISIONAL.
IANA timezone data with DST gap/fold handling; Lahiri sidereal zodiac, whole-sign houses, mean lunar node and 365.25-day Vimshottari year. Each requires independent fixtures and provenance before certification.

## ADR-0004 — Offline scope (2026-11-28)
Status: PROVISIONAL.
PWA shell may precache offline; complete astronomy offline remains blocked until WASM, ephemeris files and storage verification pass.

## ADR-0005 — Browser Swiss Ephemeris candidate review (2026-11-28)
Status: UNDER EVALUATION (documentation review only, no runtime proof).
The documented `@swisseph/browser` wrapper supports WASM initialization, `setSiderealMode(SiderealMode.Lahiri)`, `getAyanamsaExUt`, `calculatePosition`, `calculateHouses`, `calculateNodesAndApsides`, `calculateRiseTransitSet` and `loadEphemerisFiles` with in-memory bytes. Source: https://github.com/swisseph-js/swisseph/blob/main/packages/browser/README.md . The default bundled model is Moshier; Swiss file-based calculation MUST request the proper flag and check the returned flags, and all required data must be bundled locally. Browser Safari/WebKit compatibility and output agreement have NOT been tested. Source indicates AGPL-3.0; legal compatibility review remains mandatory before distribution. No wrapper code or ephemeris data has been bundled yet.
