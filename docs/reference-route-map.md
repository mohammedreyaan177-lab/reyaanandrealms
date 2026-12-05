# Reference Route Map — `https://www.thorgal.com/`

Navigation connects a full-viewport WebGL threshold (`/`) to five primary editorial pillars via `HamburgerMenu`, `AnchorNav`, and internal cross-links.

```mermaid
flowchart TD
    Home["/ (Opening Threshold · AnchorNav + 3D Doors)"]
    Menu["HamburgerMenu Overlay (700ms Split-Char Reveal)"]

    Home --> Menu
    Menu --> Univers["/univers (World Lore)"]
    Menu --> Personnages["/personnages (Characters)"]
    Menu --> Albums["/albums (Series & Volumes)"]
    Menu --> Auteurs["/auteurs (Creators)"]
    Menu --> Communaute["/communaute (Community)"]
    Menu --> Privacy["/politique-de-confidentialite"]

    Personnages --> CharDetail["/personnages/[slug]"]
    Albums --> SeriesArchive["/albums/[series]"]
    SeriesArchive --> AlbumDetail["/albums/[series]/[volume]"]
    AlbumDetail --> AuthorCredit["/albums/[series]/[volume]/[author]"]
    Auteurs --> AuthorDetail["/auteurs/[slug]"]
    AuthorDetail --> AuthorBio["/auteurs/[slug]/biographie"]
    Communaute --> Articles["/communaute/articles (Connection closed on fetch)"]
```
