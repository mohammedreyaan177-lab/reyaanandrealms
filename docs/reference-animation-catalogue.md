# Reference Animation Catalogue — `https://www.thorgal.com/`

Observed directly from `AnchorNav`, `TextReveal`, `HamburgerMenu`, `ScrollToExplore`, `Loader`, and `BaseLayout.css`.

| Component | Trigger | Initial State | Final State | Timing & Easing | Reduced Motion |
|---|---|---|---|---|---|
| **AnchorNav** (`c-anchor-nav`) | `HOME:SCROLL_IN` or button `hover` | Chars masked in `overflow-y-clip` at `translateY(100%)` | Chars slide to `translateY(0%)` | `duration: 0.3s`, `ease: "easeInOut"`, `stagger: 0.01s` | `duration: 0`, `delay: 0` |
| **HamburgerMenu** (`c-hamburger-menu`) | Click `#main-menu` / `#menu-close` / overlay | `.split` chars at `translate-y-full` (`100%`) | `translate-y-0` (`0%`), overlay active | `700ms` base + `35ms * charIndex` `--delay`, locks scroll | `motion-reduce:duration-0 motion-reduce:delay-0` |
| **TextReveal** (`TextReveal.astro`) | `inView` intersection | Split lines/words/chars clipped | Revealed sequentially | `duration: 0.4s`, `stagger: 0.03s`, `easeIn` / `easeInOut` / `easeOut` | Instant reveal (`duration: 0`) |
| **ScrollToExplore** (`c-scroll-to-explore`) | Mount + `4000ms` interval | `y: 0` per split char | Wave `y: [0, -6, 0]` | `duration: 0.4s`, `ease: "easeInOut"`, `stagger: 0.03s` | `duration: 0`, `delay: 0` |
| **PhotoSwipe Gallery** | Click gallery item | `opacity: 0` | `opacity: 1` | `cubic-bezier(0.4, 0, 0.22, 1)` | Instant |
| **Route Veil (`BRUSH:*`)** | Link click (`PAGE:LEAVE` / `BRUSH:COVER_START`) | Transparent | Dark veil covers then unveils | Coordinated with menu close | Instant |
