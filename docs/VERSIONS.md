# PixTypo — Version & Edition Architecture

## 1. Edition Matrix

| Version | Git Branch | Status | Target Scope |
| :--- | :--- | :--- | :--- |
| **v1.0.0** | `free` | **Production Ready** | 100% Free Edition — 12 curated 1-click native typography styles, offline single-file bundle, Figma Light/Dark sync. |
| **v1.x** | `free` | Planned | Expanded free style drops (*"More curated designs coming soon"*). |
| **v2.0** | `pro` | Planned | Pro Edition — Real-time `EditorScreen`, live preview canvas, parameter sliders & color pickers, and multi-layer compound 3D/Sticker/Retro stacks (`layeredRenderer`). |

---

## 2. V1.0.0 Typography Style Catalog

| # | ID | Name | Category | Main Look | Difficulty | Starred | Figma Paint & Effect Stack |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `01` | `candy-pop` | Candy Pop | Graphic | Cute, colorful, soft | Easy | ⭐ | 3-stop `GRADIENT_LINEAR` (135°) + white stroke + 1 inner shadow + 1 drop shadow |
| `02` | `jelly` | Jelly | Glass | Translucent, glossy | Medium | ⭐ | 3-stop `GRADIENT_LINEAR` (180°, 0.7 opacity) + white stroke + 1 inner shadow + 1 drop shadow |
| `03` | `puffy` | Puffy | 3D | Inflated 3D | Medium | ⭐ | 3-stop `GRADIENT_LINEAR` (135°) + white stroke + 1 inner shadow + 1 drop shadow |
| `04` | `sticker` | Sticker | Graphic | Bold sticker text | Easy | — | `SOLID` fill + 6px white stroke + hard offset drop shadow + ambient drop shadow |
| `05` | `soft-glass` | Soft Glass | Glass | Frosted glass | Medium | ⭐ | 3-stop `GRADIENT_LINEAR` (135°, 0.55 opacity) + white stroke + `BACKGROUND_BLUR` (12) + inner & drop shadow |
| `06` | `neon-glow` | Neon Glow | Glow | Bright glowing text | Easy | — | `SOLID` white core + cyan stroke + 3-tier cyan/blue `DROP_SHADOW` bloom |
| `07` | `chrome` | Chrome | Metallic | Metallic 3D | Medium | ⭐ | 6-stop `GRADIENT_LINEAR` (180°) + white stroke + dark inner shadow + drop shadow |
| `08` | `holographic` | Holographic | Glow | Rainbow/refraction | Advanced | ⭐ | 5-stop `GRADIENT_LINEAR` (135°) + white stroke + inner shadow + 3-tier iridescent `DROP_SHADOW` |
| `09` | `emboss` | Emboss | 3D | Premium raised text | Easy | — | `SOLID` neutral fill + dual opposing `INNER_SHADOW` + soft drop shadow |
| `10` | `paper-print` | Paper Print | Editorial | Editorial/printed | Easy | — | `SOLID` dark ink fill + crisp micro drop shadow |
| `11` | `glitch` | Glitch | Graphic | Digital distortion | Advanced | — | `SOLID` white fill + opposing red/cyan RGB-split `DROP_SHADOW` + soft shadow |
| `12` | `liquid-melt` | Liquid Melt | 3D | Gooey/liquid | Advanced | ⭐ | 3-stop `GRADIENT_LINEAR` (135°) + pink stroke + inner highlight + violet drop shadow |

---

## 3. Versioning Protocol for Figma

- **`package.json` (`"version": "1.0.0"`)**: Source-of-truth semantic version for the codebase and `CHANGELOG.md`.
- **`manifest.json` (`"api": "1.0.0"`)**: Specifies the **Figma Plugin API version**, not the plugin's release version.
  - **Do not add a `"version"` field to `manifest.json`** — Figma's manifest schema rejects unknown keys.
  - Plugin release numbers (`Version 1`, `1.0.0`, etc.) and release notes are entered directly inside Figma Desktop's **Publish** dialog when submitting or updating the plugin.
