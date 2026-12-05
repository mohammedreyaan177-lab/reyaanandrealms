# Image Placement Report

## Realm & Hero Mapping

| Realm | Image | Usage | Suitability | Decision |
|---|---|---|---|---|
| Opening Experience (Hero) | `1.jpg` -> `opening-environment.jpg` | Hero background | Suitable | **Approved** |
| 01 — Origin | `2.jpg` -> `origin-environment.jpg` | Main background | Suitable | **Approved** |
| 02 — Forge | `4.jpg` -> `forge-environment.jpg` | Main background | Suitable | **Approved** |
| 03 — Automation | `screens/` had none suitable -> `automation-environment.jpg` | Main background | Missing / Replaced | **Generated** |
| 04 — Archives | `screens/` had none suitable -> `archives-environment.jpg` | Main background | Missing / Replaced | **Generated** |
| 05 — Creative Wilds | `3.jpg` -> `creative-environment.jpg` | Main background | Suitable | **Approved** |
| 06 — Gateway | `6.jpg` / `7.jpg` unsuitable -> `gateway-environment.jpg` | Main background | Unsuitable / Replaced | **Generated** |

## Selection & Rejection Rationale

### Approved from `screens/`
- **`1.jpg` (Opening Experience)**: Depicts a lone traveler standing before a monumental carved mountain threshold during a storm. Naturally frames the "Enter the world" call to action with clean negative space on the left and right.
- **`2.jpg` (01 — The Origin)**: Ancient snow-covered mountain sanctuary with six hooded stone statues and mist. Matches the Origin brief ("ancient mountain sanctuary with Nordic architecture, mist and dramatic lighting").
- **`4.jpg` (02 — The Forge)**: Dark basalt mountain fortress with molten amber arches and runic metalwork. Provides the darker environmental tone needed for Backend Development without overpowering technical content.
- **`3.jpg` (05 — The Creative Wilds)**: Native 16:9 Nordic fjord and waterfall landscape with green slopes and golden-hour mountain peak. Visually distinct from the darker engineering realms.

### Rejected from `screens/`
- **`5.jpg`**: Ultrawide `1536×640` (only 640px tall, risking vertical upscaling blur) and depicts a warm jungle/canyon temple rather than a Nordic realm.
- **`6.jpg`**: `1920×1920` (1:1 square) loses top/bottom framing on 16:9 desktop viewports and lacks the fjord and waterfalls required for The Gateway.
- **`7.jpg`**: Copyrighted concept art containing a visible **"GOD OF WAR"** logo in the bottom-left and **"BRETT LO / ENVIRONMENT ART"** watermark in the bottom-right.
- **`8.jpg`**: Low resolution (`1000×500`) and watercolor illustration style that clashes with the photorealistic matte-painting direction.

### Generated Replacements
- **`automation-environment.jpg` (03 — The Automation Sanctuary)**: Generated 16:9 (`1376×768`) subterranean Nordic-industrial chamber with colossal bronze gears, counterweights, and golden light shafts, leaving misty vaulted negative space on the left.
- **`archives-environment.jpg` (04 — The Archives)**: Generated 16:9 (`1376×768`) colossal Nordic stone and timber library with towering shelves, astrolabes, and cool blue god-rays.
- **`gateway-environment.jpg` (06 — The Gateway)**: Generated 16:9 (`1376×768`) monumental carved stone arch perched above a misty Nordic fjord with cascading waterfalls and golden-silver storm light.

### Responsive & Mobile Strategy
Rather than stretching landscape images or using uniform dark overlays, each realm entry in `src/data/image-manifest.ts` defines per-breakpoint `objectPosition` (`desktop`, `tablet`, `mobile`) and `overlayStrength` (`light`, `medium`, `directional-left`, `directional-bottom`), verified across `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `390×844`, and `360×800`.
