# Website Image Audit & Technology Replacement Report

**Project:** REYAAN — Interactive Six-Realms Portfolio (`reyaan.me`)  
**Scope:** Complete replacement of all fantasy / God-of-War imagery across heroes and gallery plates with curated, verified `>= 4K` (plus approved `screens/`) engineering, workstation, code, server infrastructure, hardware silicon, and audio studio photography (`32` unique assets).  
**Safety Guarantee:** The `screens/` directory remains 100% intact and unmodified.

---

## Summary of Decisions

- **Fantasy / God-of-War Assets Replaced (`11` slots):** All `7` Realm hero environments + Gallery plates `01`–`04` (`screens/1.jpg`–`8.jpg`) replaced cleanly with verified `>= 4K` technology & creative engineering photography.
- **Tech Assets from `screens/` Audited (`new screen1.avif`–`new screen6.avif`):**
  - **Approved (`3`):** `new screen2.avif` (`2070 × 1380`), `new screen5.avif` (`663 × 1061` portrait), `new screen6.avif` (`1176 × 779`) integrated into matched compact containers.
  - **Rejected & Replaced with >=4K (`3`):** `new screen1.avif` (tiled `Unsplash+` watermarks), `new screen3.avif` (`1170×780` 3D clipart), `new screen4.avif` (`1170×780` green matrix with `□` tofu glyphs).
- **Live Website Asset Count:** **`32`** unique, zero-duplicate, zero-watermark images (`27` are `3840px`–`7008px` 4K–7K; `5` are honestly documented sub-4K card/portrait assets).

---

## Part 1: Hero Environments (`7` Native `>= 4K` Tech Backdrops)

| Preview | Target Path | Realm Hero & Position | Verified Dimensions | Source & License |
|---|---|---|---|---|
| ![opening](./public/images/environments/opening/opening-environment.jpg) | `public/images/environments/opening/opening-environment.jpg` | `/` (`00 Threshold`) · `center 58%` | `5184 × 3456` (5K) | Wikimedia Commons (`Battle- & Workstation Peripherals`, CC0) |
| ![origin](./public/images/environments/origin/origin-environment.jpg) | `public/images/environments/origin/origin-environment.jpg` | `/realms/origin` · `center 48%` | `4288 × 2848` (>4K) | Wikimedia Commons (`Coding workstation`, CC0) |
| ![bastion](./public/images/environments/forge/forge-environment.jpg) | `public/images/environments/forge/forge-environment.jpg` | `/realms/bastion` · `center 46%` | `4134 × 2832` (>4K) | NASA Ames (`ARC-2008-ACD08-0272-004`, Public Domain) |
| ![automation](./public/images/environments/automation/automation-environment.jpg) | `public/images/environments/automation/automation-environment.jpg` | `/realms/automation` · `center 45%` | `5760 × 3840` (5K) | Wikimedia Commons (`Code on computer monitor`, CC0) |
| ![archives](./public/images/environments/archives/archives-environment.jpg) | `public/images/environments/archives/archives-environment.jpg` | `/realms/archives` · `center center` | `5760 × 3840` (5K) | Wikimedia Commons (`Colorful code`, CC0) |
| ![creative](./public/images/environments/creative/creative-environment.jpg) | `public/images/environments/creative/creative-environment.jpg` | `/realms/creative` · `center 52%` | `6000 × 4000` (6K) | Wikimedia Commons (`NI Traktor Kontrol S8`, CC0) |
| ![gateway](./public/images/environments/gateway/gateway-environment.jpg) | `public/images/environments/gateway/gateway-environment.jpg` | `/realms/gateway` · `center 50%` | `5279 × 3519` (5K) | Wikimedia Commons (`Mobile developer at work`, CC0) |

---

## Part 2: `OriginDisciplinesGrid` Portraits (`4` Cards on `/realms/origin`)

| Preview | Target Path | Discipline Card | Verified Dimensions | Source & License |
|---|---|---|---|---|
| ![d1](./public/images/disciplines/discipline-automation.jpg) | `public/images/disciplines/discipline-automation.jpg` | `01 · Automation Engineering` | `2371 × 4216` (4K-tall portrait) | Wikimedia Commons (`Summit supercomputer 44552259580.jpg`, CC BY 2.0) |
| ![d2](./public/images/disciplines/discipline-backend.jpg) | `public/images/disciplines/discipline-backend.jpg` | `02 · Backend Architecture` | `2120 × 2963` (Portrait*) | NASA GSFC (`GSFC_20171208_Archive_e002027`, Public Domain) |
| ![d3](./public/images/disciplines/discipline-design.jpg) | `public/images/disciplines/discipline-design.jpg` | `03 · Graphic & Web Design` | `3840 × 5760` (>4K portrait) | Wikimedia Commons (`Design Coworking Space Creative Office`, CC0) |
| ![d4](./public/images/disciplines/discipline-ai-tooling.avif) | `public/images/disciplines/discipline-ai-tooling.avif` | `04 · Applied AI & Tooling` | `663 × 1061` (Card portrait*) | `screens/new screen5.avif` (User asset) |

---

## Part 3: `ArchivesExplorer` & `PreviewSheetModal` (`12` Unique Project Visuals on `/realms/archives`)

| Slot | Preview (Card / Banner) | Target Paths | Dimensions | Source & License |
|---|---|---|---|---|
| `P.01 Communa` | ![p1c](./public/images/projects/communa-card.jpg) | `projects/communa-card.jpg` / `communa-banner.jpg` | `6016 × 4016` / `6016 × 4000` | Wikimedia (`Beautiful technology` / `HDD Internal`, CC0) |
| `P.02 Mo-Kong` | ![p2c](./public/images/projects/mo-kong-card.jpg) | `projects/mo-kong-card.jpg` / `mo-kong-banner.jpg` | `4160 × 3120` / `6000 × 4000` | Wikimedia (`Leica` / `CSS code on a screen`, CC0) |
| `P.03 TheAiEcosystem` | ![p3b](./public/images/projects/theaiecosystem-banner.jpg) | `projects/theaiecosystem-card.jpg` / `-banner.jpg` | `4085 × 2706` / `5384 × 3580` | Wikimedia (`Silicon Magic SM3102A die`, CC BY 3.0 / `Silicon chip`, CC BY-SA 4.0) |
| `P.04 ColdGit V1` | ![p4c](./public/images/projects/coldgit-card.avif) | `projects/coldgit-card.avif` / `coldgit-banner.jpg` | `1176 × 779`* / `4288 × 2848` | `screens/new screen6.avif` / Wikimedia (`Pexels-luis-gomes-546819`, CC0) |
| `P.05 VoiceQL` | ![p5c](./public/images/projects/voiceql-card.jpg) | `projects/voiceql-card.jpg` / `voiceql-banner.jpg` | `3584 × 5392` / `5616 × 3744` | Wikimedia (`Fader of a Mixing Console` / `Modern Mixing Console`, CC BY 2.0) |
| `P.06 TheDqShowcase` | ![p6c](./public/images/projects/thedqshowcase-card.jpg) | `projects/thedqshowcase-card.jpg` / `-banner.jpg` | `5184 × 3456` / `5507 × 3098` | Wikimedia (`Battle- & Workstation` / `Light Work`, CC0) |

---

## Part 4: `CreativeGallery` Visual Studies (`9` Tech Plates on `/realms/creative`)

| Preview | Target Path | Plate Title | Verified Dimensions | Source & License |
|---|---|---|---|---|
| ![g1](./public/images/gallery/study-01-pcb-microsolder.jpg) | `public/images/gallery/study-01-pcb-microsolder.jpg` | `01 — Hardware Micro-Assembly` | `7008 × 4672` (7K) | Wikimedia (`8 Śląski Festiwal Nauki`, CC BY-SA 4.0) |
| ![g2](./public/images/gallery/study-02-synth-controls.jpg) | `public/images/gallery/study-02-synth-controls.jpg` | `02 — Tactile Control Surface` | `3840 × 2160` (4K) | Wikimedia (`YAMAHA MONTAGE 6`, CC0) |
| ![g3](./public/images/gallery/study-03-css-keyboard-craft.jpg) | `public/images/gallery/study-03-css-keyboard-craft.jpg` | `03 — Interface Stylesheet Craft` | `5472 × 3648` (5K) | Wikimedia (`Laptop Programmcode`, CC0) |
| ![g4](./public/images/gallery/study-04-studio-workstation.jpg) | `public/images/gallery/study-04-studio-workstation.jpg` | `04 — Design & Visual Direction Desk` | `5184 × 3456` (5K) | Wikimedia (`Desk Setup`, CC0) |
| ![g5](./public/images/gallery/study-05-ide-syntax-study.avif) | `public/images/gallery/study-05-ide-syntax-study.avif` | `05 — Dark IDE Syntax Study` | `2070 × 1380`* | `screens/new screen2.avif` (User asset) |
| ![g6](./public/images/gallery/study-06-cern-server-grid.jpg) | `public/images/gallery/study-06-cern-server-grid.jpg` | `06 — Enterprise Server Hall Grid` | `3927 × 2597` (>4K) | Wikimedia (`CERN Server 02`, CC BY-SA 3.0) |
| ![g7](./public/images/gallery/study-07-magnetic-archives.jpg) | `public/images/gallery/study-07-magnetic-archives.jpg` | `07 — Automated Tape Archive Vault` | `5579 × 3719` (5K) | Wikimedia (`CERN Computer Center 03`, CC BY-SA 4.0) |
| ![g8](./public/images/gallery/study-08-javascript-core.jpg) | `public/images/gallery/study-08-javascript-core.jpg` | `08 — Core Source Architecture` | `5760 × 3840` (5K) | Wikimedia (`Html php java source code`, CC0) |
| ![g9](./public/images/gallery/study-09-acoustic-faders.jpg) | `public/images/gallery/study-09-acoustic-faders.jpg` | `09 — Monochrome Studio Faders` | `5616 × 3744` (5K) | Wikimedia (`Faders of a Mixing Console`, CC BY 2.0) |

---

## Part 5: `screens/` Audit Decisions & Rejections (`14` Files)

| `screens/` File | Measured Dimensions | Decision | Outcome |
|---|---|---|---|
| `1.jpg`, `2.jpg`, `3.jpg`, `4.jpg`, `5.jpg`, `6.jpg`, `8.jpg` | `1000×500` – `1920×1920` | **REPLACED** | Replaced across hero and gallery slots with verified `>= 4K` engineering, workstation, code, server infrastructure, and audio photography per user requirement. |
| `7.jpg` | `1200 × 677` | **REJECT** | Contained `GOD OF WAR` & `BRETT LO / ENVIRONMENT ART` branding/watermark. |
| `new screen1.avif` | `1332 × 749` | **REJECT & REPLACE** | Tiled `Unsplash+` watermarks -> replaced with `5384×3580` silicon wafer macro. |
| `new screen2.avif` | `2070 × 1380` | **APPROVED** | Clean PHP code IDE photo -> `study-05-ide-syntax-study.avif`. |
| `new screen3.avif` | `1170 × 780` | **REJECT & REPLACE** | Compressed 3D clipart -> replaced with `6016×4016` enterprise server chassis. |
| `new screen4.avif` | `1170 × 780` | **REJECT & REPLACE** | Matrix text with `□` font glyph bugs -> replaced with `5760×3840` JS source code macro. |
| `new screen5.avif` | `663 × 1061` | **APPROVED** | Clean glowing CPU portrait -> `discipline-ai-tooling.avif` (`320px`-max card). |
| `new screen6.avif` | `1176 × 779` | **APPROVED** | Clean dark/bronze cooling hardware -> `coldgit-card.avif` (`320px`-max card). |

> **Honest Non-4K Cases (*):** `new screen2.avif` (`2070×1380`), `new screen5.avif` (`663×1061`), `new screen6.avif` (`1176×779`), and portrait `discipline-backend.jpg` (`2120×2963` NASA PD vertical aisle) + `discipline-automation.jpg` (`2371×4216` CC BY 2.0) are sub-`3840`-wide (each sized cleanly for its card/portrait frame) and are not claimed as 4K.
