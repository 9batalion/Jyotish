# Jyotish — progress register

Updated: 2026-11-28

## Phase 0 — Technical spike (IN PROGRESS)

- PASS — Repository `9batalion/Jyotish` identified, public, `main`, and write permission confirmed with successful commits.
- PASS — Complete original plan v1.1 committed as `PLAN.txt`.
- PASS — TypeScript strict + Vite + React shell, hash navigation, dark mobile styling, manifest and generated service worker implemented on feature branch.
- PASS — Runner-generated `package-lock.json` committed via isolated bootstrap, after successful `npm ci`. Bootstrap run [46197681160](https://github.com/9batalion/Jyotish/actions/runs/46197681160), source commit `46c39b996f658dd8bc656690784203f1c294a572`.
- PASS — PR [#1](https://github.com/9batalion/Jyotish/pull/1) CI run [46197796056](https://github.com/9batalion/Jyotish/actions/runs/46197796056), tested head SHA `4ac3c5ad9ae0ad80d7517faf93d6f76e6ada28ef`: npm ci, ESLint, TypeScript, 3 Vitest unit tests, Vite production build, structural dist validation, Chromium installation and 1 Playwright browser navigation test all passed. The test only demonstrates the preview shell, not astronomical computation.
- PASS — CI diagnosis: Playwright 1.51.1 failed to install on ubuntu26.04, corrected by pinning CI runner to ubuntu-24.04.
- PASS (documentation review only) — Browser Swiss Ephemeris wrapper documented API for Lahiri, nodes, houses, rise/set, WASM and local ephemeris files; see ADR-0005.
- TODO — Integrate vetted Swiss Ephemeris WASM and licensed local ephemeris data; verify actual calculations against independent reference and prevent silent Moshier fallback.
- TODO — Test WebKit and true offline chart calculation with bundled WASM; validate time zone DST and historical offsets.
- TODO — Generate reference fixture, license review, publishable source notices and measure offline data bundle.
- BLOCKED — No certified celestial positions or D1 chart until WASM reference checks.
- BLOCKED — Physical iOS/Android offline tests have not been performed.
- NOT DONE — Public GitHub Pages deployment and mobile PWA installation have not been verified.

## Decision and next step

REVISE / continue phase 0, not GO to astronomical MVP. The present PWA shell is a **technical preview**, not a functioning horoscope generator.

Next: validate exact browser wrapper API and licensing, implement a typed worker adapter using correctly configured Lahiri and real ephemeris assets, run an independent reference check, then certify offline behavior. Preserve manual-only deploy until this gate passes.

Do not mark later commits PASS until their own CI check is inspected.

## 2026-11-29 — Ephemeris spike
- PASS — main CI [46198033830](https://github.com/9batalion/Jyotish/actions/runs/46198033830) on d87ac4c9603aed8200c9bed79e7cfb4c76fbba80.
- IMPLEMENTED / UNTESTED — strict Swiss/sidereal/speed flag checks, finite output validation, D1 classification and Ketu derivation; synthetic unit tests on PR #2.
- RUNNING — isolated npm package inspection of @swisseph/browser@1.6.0; version taken from upstream main package manifest, registry availability not yet confirmed. No runtime dependency or public deployment added.
- Next: inspect package probe and PR CI logs; verify actual return flags and WASM API, license and data provenance before integration. No astronomical accuracy claim.
