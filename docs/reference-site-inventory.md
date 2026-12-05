# Reference Site Inventory — `https://www.thorgal.com/`

**Inspection Method**: Direct HTTP + HTML + CSS (`BaseLayout.CvagJrvA.css`) + Astro JS bundle inspection + `sitemap-index.xml` discovery. *(Note: Live Chrome DevTools screenshot inspection was unavailable because `DevToolsActivePort` was not active on the host machine; all structural, CSS, font, and animation findings below are directly observed from the live production markup, stylesheets, and JS modules.)*

## Inspected Primary Routes

| URL | HTTP | Page Title | H1 | Purpose & Layout Structure | Key Components Observed |
|---|---|---|---|---|---|
| `/` | 200 | `Thorgal \| Univers officiel de la saga culte` | None (WebGL/door hero) | Full-viewport 3D/environmental threshold experience introducing chapters via scroll-linked doors | `Loader`, `AppHeader`, `HamburgerMenu`, `AnchorNav`, `Canvas` (`/models/door_01.glb`), `ScrollToExplore`, `WebGLAudio` |
| `/univers` | 200 | `Univers Thorgal \| Mythologie, mondes et légendes` | `L'univers de Thorgal` | Editorial lore & worldbuilding overview over 24-column grid | `AppHeader`, `TextReveal`, `Badge`, `Button` |
| `/personnages` | 200 | `Personnages Thorgal \| Héros, dieux et ennemis` | `Thorgal et ses compagnons` | Character directory linking to individual lore profiles | `AppHeader`, `TextReveal`, character cards |
| `/personnages/thorgal-aegirsson` | 200 | `Thorgal Aegirsson - Thorgal` | `Thorgal Aegirsson` | Individual character detail page | `AppHeader`, `TextReveal`, PhotoSwipe gallery |
| `/albums` | 200 | `Albums Thorgal \| Découvrez la saga tome par tome` | `Explorez les aventures de Thorgal` | Series & volume catalogue organized by saga | `AppHeader`, `TextReveal`, series links |
| `/albums/thorgal` | 200 | `Thorgal Archives - Thorgal` | `Thorgal` | Series archive listing individual album detail routes | `AppHeader`, archive grid |
| `/auteurs` | 200 | `Auteurs Thorgal \| Les créateurs de la saga` | `Les auteurs de Thorgal` | Creator & author directory | `AppHeader`, `TextReveal`, author cards |
| `/communaute` | 200 | `Communauté Thorgal \| Actualités et passion des fans` | `Bienvenue dans la communauté Thorgal` | Community & news hub | `AppHeader`, `TextReveal` |
| `/politique-de-confidentialite` | 200 | `Politique de confidentialité - Thorgal` | `Politique de confidentialité` | Legal / privacy policy page | `AppHeader`, legal prose |

## Discovered But Inaccessible / Unverified
- `/communaute/articles`: Linked from `/` and `sitemap-index.xml`, but returned a connection reset (`The connection was closed unexpectedly`) during automated fetch.
- Additional album/character/author sub-routes listed in `sitemap-index.xml` follow the `/albums/<series>/<slug>`, `/personnages/<slug>`, and `/auteurs/<slug>` templates.
