# ORBIT next-generation plan

Branch: `feature/orbit-next-generation`. Baseline: `main` @ 7ce23c6, 57/57 tests passing, no runtime dependencies (Three.js 0.161 via import map).

## Audit summary

| Area | Finding |
| --- | --- |
| Structure | `src/app/main.js` (≈1 000 dense lines) owns the 3D scene, overlays, sound, discovery and commands. `src/astronomy`, `src/planetarium`, `src/motion` are cleanly separated and tested. |
| Animation | `orbit-motion.js` already provides reveals, parallax, tilt, atmosphere. The main scene runs one rAF loop that is skipped, not cancelled, while an overlay is open. Sound visualizer has a second loop. |
| Navigation | Header tabs cover 7 destinations; Earth, Deep Space and Sound Studio have no direct entry. Search exists only inside the command deck. |
| Personal data | Field log uses a bare `localStorage` key inside `main.js`; no collections, no recents, no storage abstraction. |
| Assets | Planet textures are hot-linked from solarsystemscope.com (attribution/licensing and availability risk). NASA/ESA imagery is hot-linked with attribution. Three deep-sky cards are procedural and labelled as such. |
| Tests | `tests/site.test.js` asserts on source strings; refactors must update them deliberately. |
| Dependencies | None to remove. No new runtime dependencies are added by this work. |

## Staged delivery

1. **Core modules** (`src/core/`): shared frame scheduler (one rAF loop, per-task visibility pausing), Personal Observatory store with a swappable storage adapter, and an astronomical object search index. Unit tested in Node.
2. **Navigation**: floating nav exposing all eleven destinations with active indicators, plus search wired to the index.
3. **Earth Observatory**: lazy-loaded module, its own renderer created on open and fully disposed on close, using the shared scheduler.
4. **Personal Observatory UI**: migrate the field log onto the store (existing data preserved), add collections and recents.
5. **Verification**: `npm run check`, `npm test`, headless-browser passes for desktop, mobile and reduced motion, console-error sweep.

## Deliberately deferred (needs asset licensing or a larger refactor)

Scroll-driven Earth-to-galaxy homepage journey, Deep Space Explorer scene, Mission trajectory visualizations and spacecraft models, Cosmic Timeline cinematic rebuild, Sound Studio spectrum upgrade, self-hosted compressed textures, Discovery of the Day with a live source. Each is listed in the PR as a follow-up.
