# REYAAN Animation Mapping

| Reference Interaction | Observed Behaviour | REYAAN Adaptation | Implementation Component |
|---|---|---|---|
| **AnchorNav Split-Char Reveal** | `0.3s` `easeInOut`, `0.01s` char stagger, `overflow-y-clip` `translateY(100% -> 0%)` | Side-docked `AnchorNav` on Opening Threshold with numbered realm indices (`00`–`06`) & split-char label reveal on active/hover | `src/components/navigation/AnchorNav.tsx` |
| **HamburgerMenu Overlay** | `700ms` base + `35ms` char stagger, scroll lock, `Escape` / backdrop close | Upgraded `RealmAtlasOverlay` with split-char realm titles (`35ms` stagger, `0.7s` ease), body scroll lock, and active route highlight | `src/components/navigation/RealmAtlasOverlay.tsx` |
| **TextReveal** | `inView` split-line/word reveal (`0.4s`, `0.03s` stagger) | Reusable `TextReveal` component masking headlines/eyebrows in `overflow-hidden` with `prefers-reduced-motion` bypass | `src/components/animations/TextReveal.tsx` |
| **ScrollToExplore Wave** | `y: [0, -6, 0]` per char, `0.4s`, `0.03s` stagger every `4000ms` | `ScrollToExplore` component at bottom of Opening Threshold | `src/components/animations/ScrollToExplore.tsx` |
| **PhotoSwipe Lightbox** | `cubic-bezier(0.4, 0, 0.22, 1)` image modal inspection | `RealmLightbox` modal for inspecting full environmental artwork / project artifacts in Creative Wilds & Archives | `src/components/ui/RealmLightbox.tsx` |
| **Route Veil Transition** | `BRUSH:COVER_START` / `UNVEIL_START` veil | `RealmTransition` wrapper using Framer Motion `AnimatePresence` + dark veil wipe on route entry | `src/components/animations/RealmTransition.tsx` |
