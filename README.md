# PixTypo — Figma Plugin

> **Beautiful Typography Effects for Figma**  
> Fast, visual, simple, and enjoyable typography styling directly on existing text layers.

---

## 🎨 Overview

PixTypo allows designers to select existing text in Figma, pick a typography effect from a visual gallery, fine-tune intuitive controls with live preview, and apply the result directly to their design canvas — all while **preserving editable text** whenever technically possible.

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js**: v18+ (tested on Node v22)
- **Figma Desktop App**

### 2. Install Dependencies
```bash
npm install
```

### 3. Local Browser Dev Mode (Instant UI testing without opening Figma)
```bash
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) in any browser to preview, test sliders, toggle themes, and explore effects interactively.

### 4. Build for Figma
```bash
npm run build
```
This produces:
- `dist/index.html`: Fully inlined, self-contained single-file UI bundle for Figma's iframe.
- `dist/main.js`: Figma Main Thread plugin sandbox script.
- `manifest.json`: Ready to import into Figma.

### 5. Load in Figma
1. In the Figma desktop app, open any document.
2. Go to **Plugins** → **Development** → **Import plugin from manifest...**.
3. Select `manifest.json` located in this directory.
4. Run **PixTypo**!

---

## 🛠 Project Structure

```
PixTypo/
├── manifest.json              # Figma plugin manifest
├── package.json               # Scripts & dependencies
├── tsconfig.json              # TypeScript compiler configuration
├── vite.config.ts             # Vite single-file UI builder
├── vite.config.plugin.ts      # Vite main-thread bundle builder
├── src/
│   ├── plugin/
│   │   └── main.ts            # Figma sandbox thread & event orchestration
│   ├── figma/
│   │   ├── selection/         # Selection reader & text property inspector
│   │   └── fonts/             # Safe asynchronous font loader
│   ├── renderers/
│   │   ├── native/            # Native Figma strokes, fills, dropShadows
│   │   └── layered/           # Editable multi-layer text stacks (3D, Retro, Sticker, Neon)
│   ├── core/
│   │   └── effects/           # Declarative effect registry & parameter definitions
│   ├── shared/
│   │   └── types/             # Typed message protocol & effect models
│   └── ui/
│       ├── index.html         # HTML root
│       ├── main.tsx           # React bootstrap
│       ├── App.tsx            # View state & Figma message bridge
│       ├── styles/            # Theme tokens, custom sliders & global styling
│       ├── components/        # Header, SelectedTextCard, Search, Sliders, Pickers
│       ├── screens/
│       │   ├── BrowserScreen.tsx  # Screen 1: Effects Gallery & Selection Card
│       │   └── EditorScreen.tsx   # Screen 2: Real-time Effect Editor & Controls
│       └── preview/
│           └── EffectPreviewCanvas.tsx # Real-time interactive canvas preview
└── dist/                      # Production plugin bundle
```

---

## 💎 Features Built

- **Screen 1 — Effects Browser**:
  - Live Selected Text Card (displays characters, font family, weight, and size).
  - Search input with instant filtering across effect names, taglines, and categories.
  - Category filter pills (`All`, `3D`, `Shadow`, `Outline`, `Glow`, `Retro`, `Playful`).
  - Sort selector (`Recommended`, `A–Z`, `Newest`, `Free First`, `Pro First`).
  - 2-Column responsive cards with custom stylized preview thumbnails and Free/Pro badges.
  - Light Mode and Dark Mode toggle with CSS variables adhering to Figma's theme tokens.
  - Footer with Help, Tutorials, and Pixoptimo branding.

- **Screen 2 — Effect Editor**:
  - Back navigation button with active effect badge.
  - Hero Real-Time Preview Box with floor reflection and live parameter rendering.
  - Sliders with animated purple progress tracks, numeric readouts, and units (`px`, `°`, `%`).
  - Color pickers with swatches, hex text inputs, and native Eyedropper API support.
  - Secondary `Reset` action restoring defaults.
  - Primary `Apply to Text` action that dispatches typed commands to the Figma sandbox.
