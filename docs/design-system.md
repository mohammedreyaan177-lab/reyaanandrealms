# Design System — REYAAN: The Six Realms

## Color Palette
- **Charcoal (`#0C1014`)**: Primary canvas and deep atmospheric shadow base.
- **Slate Grey (`#1B242C`)**: Elevated surfaces, glassmorphic realm panels, navigation drawers.
- **Nordic Blue (`#3B5A6E`)**: Atmospheric highlights, Archives & Gateway accents.
- **Weathered Stone (`#8D99A0`)**: Secondary borders, subtle rules, inactive metadata.
- **Forest Green (`#264642`)**: Natural accent for The Creative Wilds.
- **Muted Silver (`#E4EAEE` / `#9AA7B0`)**: Primary and secondary readable typography.
- **Antique Gold (`#C99D5A`)**: Restrained focal accents, active realm indicators, focus rings.

## Typography
- **Display**: `Cinzel` — Carved Nordic architectural proportions for realm titles and hero identity.
- **Body & UI**: `Plus Jakarta Sans` — Clean, legible sans-serif for narrative and project cards (`max-width: 68ch`).
- **Technical**: `JetBrains Mono` — System metrics, stack tags, and automation pipelines.

## Environmental Overlay Philosophy
Overlays are never uniform across realms. Each realm uses a calibrated `overlayStrength` from `src/data/image-manifest.ts`:
- `light`: Preserves atmospheric depth when left-side negative space is already dark (`Automation`, `Archives`).
- `directional-left`: Smooth horizontal scrim supporting left-aligned editorial panels while keeping right-side landmarks crisp (`Origin`, `Forge`, `Gateway`).
- `directional-bottom`: Vertical scrim anchoring bottom entrance navigation (`Opening`, `Creative Wilds`).
