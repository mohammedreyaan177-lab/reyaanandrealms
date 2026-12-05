# Reference Typography Analysis — `https://www.thorgal.com/`

## Observed Font Resources (`/` inline `@font-face` & `BaseLayout.css`)

1. **Display Face — `Artifex Hand CF`** (`--font-artifex`)
   - **Weights loaded**: `400`, `700`, `900` (`.woff2`, `.woff`, `.otf`)
   - **Fallback metric overrides**: `Arial` (`size-adjust: 104.9796%`, `ascent-override: 112.2122%`, `descent-override: 34.8639%`)
   - **Licensing**: Commercial / proprietary font (`Artifex Hand CF` by Connary Fagen). **Cannot be redistributed.**
   - **REYAAN Legal Equivalent**: **`Cinzel`** (Google Fonts, weights `500`, `600`, `700`) — shares high-contrast carved-stone serif proportions and monumental uppercase presence.

2. **Body / UI Sans — `Mulish`** (`--font-mulish`)
   - **Weights loaded**: `400`, `700` (`.woff2`, `font-display: swap`)
   - **Fallback metric overrides**: `Arial` (`size-adjust: 100.7176%`, `ascent-override: 99.7839%`, `descent-override: 24.8219%`)
   - **Licensing**: Open Font License (Google Fonts).
   - **REYAAN Legal Equivalent**: **`Mulish`** loaded directly via `next/font/google` (`400`, `500`, `600`, `700`) + **`JetBrains Mono`** for technical metrics!
