# Existing Application Audit — REYAAN: The Six Realms

Audited prior to Phase 5–10 reverse-engineered refinements.

- **Framework & Runtime**: Next.js `16.5.0` (App Router, Turbopack), React `19.3.1`, TypeScript `7.0.2` (`strict: true`).
- **Styling**: Tailwind CSS `4.3.5` (`@tailwindcss/postcss`), CSS variables in `src/styles/globals.css`.
- **Animation & 3D**: `framer-motion` `15.0.1`, `gsap` `3.15.1`, `three` `0.187.0`, `@react-three/fiber` `9.8.2`, `@react-three/drei` `10.7.9`.
- **Forms & Validation**: `react-hook-form` `7.92.0`, `@hookform/resolvers` `7.0.12`, `zod` `4.6.7`, `POST /api/contact`.
- **Existing Routes**: `/`, `/realms/origin`, `/realms/forge`, `/realms/automation`, `/realms/archives`, `/realms/creative`, `/realms/gateway`, `/api/contact`.
- **Image Pipeline**: `src/data/image-manifest.ts` with 7 approved assets in `public/images/environments/` (`screens/` preserved untouched).
- **Gaps Identified vs `thorgal.com`**:
  1. Missing `Mulish` body font (matching `thorgal.com`'s exact `--font-mulish`) and 24-column `--custom-container` grid tokens in `src/styles/design-tokens.css`.
  2. Missing `AnchorNav` (side-docked numbered navigation with split-char hover/active reveal).
  3. Missing `TextReveal` (split-line/char masked reveal) and `ScrollToExplore` (periodic character wave).
  4. Missing `RealmLightbox` (PhotoSwipe-inspired artwork & project inspection modal) in `05 — The Creative Wilds` and `04 — The Archives`.
  5. Missing `HamburgerMenu`-style staggered split-char reveal & body scroll lock in `RealmAtlasOverlay`.
