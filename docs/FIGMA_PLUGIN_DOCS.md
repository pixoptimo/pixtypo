# PixTypo — Figma Community & Plugin Documentation

Use this document as the single source of truth when publishing or updating **PixTypo (Free V1)** on Figma Community.

---

## 1. Listing Metadata

- **Plugin Name**: `Pixtypo — Typography Effects` (or `PixTypo`)
- **Short Description (≤140 chars)**: `Transform Figma text in 1 click with 12 editable 3D, Glass, Chrome, Neon & Sticker styles.`
- **Tagline**: `1-click editable 3D, Glass, Chrome, Neon & Sticker text effects for Figma`
- **Primary Category**: `Typography`
- **Secondary Category**: `Visual assets`
- **Recommended Tags (11)**:
  `typography`, `text effects`, `3d text`, `glassmorphism`, `neon`, `chrome`, `holographic`, `sticker`, `gradient text`, `type styles`, `pixoptimo`
- **Support Email**: `support@pixoptimo.com`
- **Privacy Policy URL**: `https://www.pixoptimo.com/privacy`
- **Legal Contact**: `privacy@pixoptimo.com`

---

## 2. Figma Community Page Description (Copy-Paste Ready)

> **Beautiful Typography Effects for Figma — Applied in 1 Click.**
>
> **Pixtypo** lets you transform any plain Figma text layer into polished 3D, Glass, Chrome, Neon, Holographic, Sticker, Emboss, Glitch, and Editorial typography — while keeping every character **100% editable**.
>
> ### How to Use
> 1. Select any **Text** layer (or a **Group** containing a text layer) on your Figma canvas.
> 2. Open **Pixtypo** and browse, search, or filter by style category.
> 3. Click **Apply Style** — your text updates instantly using native Figma fills, gradients, strokes, shadows, and blurs.
>
> ### Included V1 Curated Styles (12 Free Styles)
> - **Candy Pop** — Soft pastel gradient with playful depth
> - **Jelly** — Translucent, glossy jelly typography
> - **Puffy** — Inflated 3D soft typography
> - **Sticker** — Bold vinyl sticker contour & crisp shadow
> - **Soft Glass** — Frosted glass with native background blur
> - **Neon Glow** — Bright multi-tier cyan neon bloom
> - **Chrome** — High-contrast liquid metallic gradient
> - **Holographic** — Rainbow iridescent gradient & glow
> - **Emboss** — Tactile raised editorial lettering
> - **Paper Print** — Clean printed-ink editorial look
> - **Glitch** — Digital RGB-split distortion
> - **Liquid Melt** — Bold gooey gradient typography
>
> ### Why Designers Love Pixtypo
> - **100% Editable Text**: No flattened PNGs, outlines, or messy duplicate layers — edit copy, font family, and size anytime.
> - **Instant 1-Click Workflow**: Zero complex sliders; every style is pre-tuned for crisp results.
> - **Light & Dark Mode**: Automatically syncs with your Figma workspace theme, with a manual toggle included.
> - **100% Private & Offline**: Runs completely locally inside Figma with zero external network requests.
>
> *More curated designs coming soon.*
>
> ### Links & Support
> - **Help & Feedback**: https://www.pixoptimo.com/feedback
> - **Tutorials**: https://www.pixoptimo.com/tutorials
> - **Website**: https://www.pixoptimo.com

---

## 3. Version 1.0.0 Release Notes (For Figma Publish Dialog)

> **Version 1.0.0 — Initial Release**
> - Introduced 12 curated 1-click typography styles (Candy Pop, Jelly, Puffy, Sticker, Soft Glass, Neon Glow, Chrome, Holographic, Emboss, Paper Print, Glitch, Liquid Melt).
> - Native Figma rendering preserves 100% editable TextNodes, supports mixed-font layers and groups, and guards against locked layers.
> - Instant search, category pills, sort modes (Recommended, Popular First, A–Z), and automatic Figma Light/Dark theme sync.

---

## 4. Figma Security, Privacy & Data Disclosure

- **Network Access**: `None` (`manifest.json` declares `"allowedDomains": ["none"]`; all UI code and assets are bundled offline into `dist/index.html`).
- **Document Access**: `dynamic-page` (uses `figma.getNodeByIdAsync` and `figma.loadFontAsync`).
- **External Links**: Footer links open `https://www.pixoptimo.com/feedback`, `https://www.pixoptimo.com/tutorials`, and `https://www.pixoptimo.com` in the user's browser.
- **Data Collection / Analytics / Auth**: None. No cookies, telemetry, tracking, or user accounts.

| Data Category | Processed | Transmitted Externally | Storage |
| :--- | :---: | :---: | :--- |
| **User Canvas / TextNodes** | Yes | No | Active Figma document only |
| **Personal Info (PII)** | No | No | N/A |
| **Analytics / Tracking** | No | No | N/A |
| **Network Requests** | No | No | Offline bundle (`allowedDomains: ["none"]`) |

---

## 5. Required Figma Community Visual Assets

- **Plugin Icon**: `128 × 128 px` PNG (use the compact `PX` mark from `Branding/pixtypo-logo-system-design.md`).
- **Cover Artwork**: `1920 × 960 px` PNG (keep key typography and logo inside the center `1600 × 960 px` safe zone so thumbnails crop cleanly).
- **Gallery Screenshots (2–4 recommended)**: Capture the plugin in both Light and Dark Figma themes alongside styled text examples on canvas.

---

## 6. Step-by-Step Publishing in Figma Desktop

1. In **Figma Desktop**, open any file and go to **Plugins → Development → Import plugin from manifest...**, then select `manifest.json`.
2. Open **Plugins → Development → PixTypo** and click **Manage plugins** (or **Publish**) to register the plugin and obtain your numeric **Plugin ID**.
3. Replace `"id": "pixtypo-typography-effects"` in `manifest.json` with the numeric Plugin ID assigned by Figma.
4. Run `npm run build` and verify `dist/index.html` and `dist/main.js` are up to date with 0 errors.
5. Paste the **Description**, **Tagline**, **Tags**, and **Release Notes** from Sections 1–3 into Figma's Publish dialog, upload your `128×128` icon and `1920×960` cover image, and submit for review.
