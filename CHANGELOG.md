# Changelog

All notable changes to **PixTypo** are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.0.0] - 2026-12-02 — Free Edition (Initial Production Release)

### Added
- **12 Curated 1-Click Typography Styles (V1 Library)**:
  - `01` **Candy Pop** ⭐ — Cute, colorful, soft gradient + inner/drop shadows
  - `02` **Jelly** ⭐ — Translucent, glossy glass-like gradient text
  - `03` **Puffy** ⭐ — Inflated 3D soft typography
  - `04` **Sticker** — Bold sticker text with thick white contour and crisp drop shadow
  - `05` **Soft Glass** ⭐ — Frosted glass with native `BACKGROUND_BLUR` and specular inner highlight
  - `06` **Neon Glow** — Bright glowing cyan neon text with multi-tier drop shadows
  - `07` **Chrome** ⭐ — High-contrast metallic 3D gradient with specular inner shadow
  - `08` **Holographic** ⭐ — Rainbow reflective gradient with iridescent multi-tone glow
  - `09` **Emboss** — Premium raised tactile typography
  - `10` **Paper Print** — Editorial printed-ink style
  - `11` **Glitch** — Digital RGB-split distorted typography
  - `12` **Liquid Melt** ⭐ — Gooey liquid gradient typography
- **Semantic Style Compiler & Native Figma Renderer**:
  - `styleCompiler.ts` compiles each semantic style into both CSS preview thumbnails and native Figma `GRADIENT_LINEAR` / `SOLID` fills, centered strokes, `DROP_SHADOW` / `INNER_SHADOW` / `BACKGROUND_BLUR` stacks, and tracking.
  - `nativeRenderer.ts` applies styles directly to existing `TextNode` layers while keeping all text 100% editable.
- **Discovery, Filtering & Selection Inspector**:
  - Instant search across style names, taglines, and categories.
  - 8 category filter pills (`All`, `Popular`, `Glass`, `3D`, `Glow`, `Metallic`, `Graphic`, `Editorial`).
  - 3 sort modes (`Recommended`, `Popular First`, `A–Z`).
  - Live Selected Text card supporting single text layers, text inside `GROUP` nodes, mixed fonts, and empty text layers.
- **UI, Theme Sync & Branding**:
  - Automatic Light / Dark Figma theme synchronization via `MutationObserver` on `.figma-dark`, plus manual theme toggle.
  - Official `PX` compact icon and `Pixtypo` wordmark SVGs (`PixtypoLogo.tsx`) and inline SVG favicon.
  - End-of-scroll roadmap note (`✦ More curated designs coming soon`).
  - Footer links for Help & Feedback (`https://www.pixoptimo.com/feedback`), Tutorials (`https://www.pixoptimo.com/tutorials`), and Pixoptimo (`https://www.pixoptimo.com`).

### Compliance & Architecture
- **Dynamic Page Loading**: Configured `"documentAccess": "dynamic-page"` in `manifest.json` using async `figma.getNodeByIdAsync` and `figma.loadFontAsync`.
- **Offline & Private**: Zero external network requests (`"allowedDomains": ["none"]`), bundled into a self-contained UI (`dist/index.html`) and sandbox script (`dist/main.js`).
