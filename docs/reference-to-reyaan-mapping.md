# Reference-to-REYAAN Feature Mapping

| Reference Experience | Observed Behaviour | REYAAN Destination | Implementation |
|---|---|---|---|
| **Main Landing (`/`)** | Full-viewport WebGL threshold with `AnchorNav`, `ScrollToExplore`, and chapter doors | Opening Experience (`/`) | **Adapt** — Added `AnchorNav` side dock, `ScrollToExplore` wave, and warm `#22201d` / `#efeeed` atmospheric palette |
| **HamburgerMenu Overlay** | Full-screen dark overlay with `700ms` + `35ms` staggered split-char links & scroll lock | `RealmAtlasOverlay` | **Adapt** — Staggered split-char realm titles, scroll lock, keyboard `Escape` support |
| **Univers (`/univers`)** | Editorial lore & philosophy over 24-column grid | `01 — The Origin` (`/realms/origin`) | **Adapt** — Asymmetric editorial layout with `TextReveal` & sanctuary negative space |
| **Albums (`/albums`)** | Filterable catalogue of series & individual volumes | `04 — The Archives` (`/realms/archives`) | **Adapt** — Interactive category filter + expandable artifact detail modal/drawer |
| **Personnages / Auteurs** | Discipline/role showcases with structured metadata | `02 — The Forge` & `03 — Automation` | **Adapt** — Structured engineering specs, pipeline blueprints & capability cards |
| **Galeries (PhotoSwipe)** | High-res artwork lightbox (`cubic-bezier(.4,0,.22,1)`) | `05 — The Creative Wilds` | **Adapt** — Interactive `RealmLightbox` inspection of approved environments & creative studies |
| **Footer / Legal** | Global footer + privacy link | `06 — The Gateway` & Global Footer | **Adapt** — Contact dispatch + persistent minimal footer across realms |
| **Community News (`/communaute`)** | Fan articles & external editorial blog | Excluded | **Exclude** — Portfolio does not host a multi-author fan blog; would dilute focus |
