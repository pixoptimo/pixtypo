# PixTypo — Figma Plugin (Free V1)

> **Beautiful Typography Effects for Figma**  
> 1-click curated typography styles applied directly to existing Figma text layers — while keeping every character 100% editable.

---

## Overview

PixTypo Free V1 provides **12 curated typography styles** (`Candy Pop`, `Jelly`, `Puffy`, `Sticker`, `Soft Glass`, `Neon Glow`, `Chrome`, `Holographic`, `Emboss`, `Paper Print`, `Glitch`, and `Liquid Melt`) compiled into native Figma fills, gradients, strokes, drop/inner shadows, background blurs, and letter spacing.

- **Zero external network access** (`"allowedDomains": ["none"]`)
- **Dynamic page loading compliant** (`"documentAccess": "dynamic-page"`)
- **Automatic Light / Dark Figma theme sync** with manual toggle
- **100% editable native Figma TextNodes** (no flattened images or duplicated layers)

---

## Getting Started

### 1. Prerequisites
- **Node.js**: v18+ (tested on Node v22)
- **Figma Desktop App**

### 2. Install Dependencies
```bash
npm install
```

### 3. Local Browser Dev Mode
```bash
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) in any browser to preview cards, search, filter, sort, and test Light/Dark themes interactively.

### 4. Typecheck & Production Build
```bash
npm run build
```
Runs `tsc --noEmit`, builds the single-file UI (`dist/index.html`), and bundles the Figma main-thread sandbox script (`dist/main.js`).

### 5. Test Locally in Figma
1. Open any document in the **Figma Desktop App**.
2. Go to **Plugins** → **Development** → **Import plugin from manifest...**.
3. Select `manifest.json` in this directory.
4. Select any text layer and run **PixTypo**.

---

## Publishing to Figma Community Checklist

Before clicking **Publish** in Figma:
1. Replace the placeholder `"id": "pixtypo-typography-effects"` in `manifest.json` with the numeric Plugin ID generated when you create/register the plugin in Figma.
2. Verify that `https://www.pixoptimo.com`, `https://www.pixoptimo.com/feedback`, and `https://www.pixoptimo.com/tutorials` are live and accessible.
3. Run `npm run build` and smoke-test all 12 styles on light and dark canvases in Figma Desktop.
4. Prepare your Figma Community icon (128×128) and cover image (1920×960) using the `PX` / `Pixtypo` brand system in [Branding/pixtypo-logo-system-design.md](Branding/pixtypo-logo-system-design.md).

---

## Documentation & Version History

- **[CHANGELOG.md](CHANGELOG.md)** — Release history and `1.0.0` Free Edition notes.
- **[docs/VERSIONS.md](docs/VERSIONS.md)** — Edition matrix (`free` vs `pro`), V1 12-style catalog, and Figma versioning rules.
- **[docs/FIGMA_PLUGIN_DOCS.md](docs/FIGMA_PLUGIN_DOCS.md)** — Copy-paste-ready Figma Community listing copy, security questionnaire answers, and publishing guide.
- **[Branding/pixtypo-logo-system-design.md](Branding/pixtypo-logo-system-design.md)** — Official `PX` / `Pixtypo` logo & typography brand guidelines.

---

## Project Structure

```text
Pixtypo/
├── CHANGELOG.md                          # Release changelog (1.0.0 Free Edition)
├── README.md                             # Project overview & setup guide
├── manifest.json                         # Figma plugin manifest (dynamic-page, offline)
├── package.json                          # Scripts (typecheck, build:ui, build:plugin, build)
├── tsconfig.json                         # Strict TypeScript configuration
├── vite.config.ts                        # Vite single-file UI builder -> dist/index.html
├── vite.config.plugin.ts                 # Vite main-thread bundle builder -> dist/main.js
├── Branding/
│   └── pixtypo-logo-system-design.md     # Official Pixtypo brand & logo system
├── docs/
│   ├── VERSIONS.md                       # Edition matrix, V1 style table & versioning protocol
│   └── FIGMA_PLUGIN_DOCS.md              # Figma Community listing & review documentation
├── src/
│   ├── vite-env.d.ts                     # Vite client & Figma plugin global typings
│   ├── plugin/
│   │   └── main.ts                       # Figma sandbox thread & message orchestration
│   ├── figma/
│   │   ├── selection/selectionReader.ts  # Current selection & font metadata reader
│   │   └── fonts/fontLoader.ts           # Async font loader (including mixed fonts)
│   ├── renderers/
│   │   └── native/nativeRenderer.ts      # Native Figma paints, strokes, effects & tracking
│   ├── core/
│   │   ├── styles/styleLibrary.ts        # Official V1 12 semantic typography styles
│   │   ├── engine/styleCompiler.ts       # Semantic style -> Figma & CSS compiler
│   │   └── effects/                      # Catalog & registry exports
│   ├── shared/
│   │   ├── types/                        # Typed message protocol, selection & style models
│   │   └── utils/effectStyling.ts        # Shared CSS/Figma lookup helpers
│   └── ui/
│       ├── index.html                    # Self-contained UI root + inline SVG favicon
│       ├── main.tsx                      # React bootstrap
│       ├── App.tsx                       # View state, theme sync & Figma bridge
│       ├── styles/                       # Theme tokens & global styling
│       ├── components/                   # Header, PixtypoLogo, SelectedTextCard, SearchAndSort, CategoryPills, EffectCard, Footer
│       └── screens/BrowserScreen.tsx     # 1-Click Styles Gallery
└── dist/                                 # Production plugin bundle (index.html + main.js)
```
