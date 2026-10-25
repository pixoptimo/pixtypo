import { EffectValues } from "../types/effect";
import { V1_TYPOGRAPHY_STYLES } from "../../core/styles/styleLibrary";
import { compileSemanticStyle } from "../../core/engine/styleCompiler";

export function hexToFigmaRgb(hex: string): { r: number; g: number; b: number } {
  let clean = hex.replace("#", "").trim();
  if (clean.length === 3) {
    clean = clean.split("").map((c) => c + c).join("");
  }
  const num = parseInt(clean, 16);
  if (isNaN(num)) {
    return { r: 1, g: 1, b: 1 };
  }
  return {
    r: ((num >> 16) & 255) / 255,
    g: ((num >> 8) & 255) / 255,
    b: (num & 255) / 255,
  };
}

export interface ComputedCssResult {
  color: string;
  WebkitTextStroke?: string;
  paintOrder?: string;
  textShadow?: string;
  backdropFilter?: string;
  filter?: string;
  backgroundColor?: string;
  borderRadius?: string;
  padding?: string;
}

export interface FigmaEffectDefinition {
  fills: Array<{
    type: "SOLID";
    color: { r: number; g: number; b: number };
    opacity?: number;
  }>;
  strokes: Array<{
    type: "SOLID";
    color: { r: number; g: number; b: number };
    opacity?: number;
  }>;
  strokeWeight: number;
  strokeAlign: "CENTER";
  effects: Array<{
    type: "DROP_SHADOW" | "INNER_SHADOW" | "BACKGROUND_BLUR" | "LAYER_BLUR";
    color?: { r: number; g: number; b: number; a: number };
    offset?: { x: number; y: number };
    radius: number;
    spread?: number;
    visible: boolean;
    blendMode?: "NORMAL";
  }>;
}

/**
 * Single source of truth that generates BOTH the CSS for preview/thumbnails
 * AND the native Figma properties for applying to Figma text layers.
 */
export function getEffectSpecifications(
  effectId: string,
  values: EffectValues = {},
  scale: number = 1.0
): { css: ComputedCssResult; figma: FigmaEffectDefinition } {
  // Check if effect is one of the V1 Typography Styles
  const semanticStyle = V1_TYPOGRAPHY_STYLES.find(
    (s) => s.id === effectId || s.index === effectId || s.name.toLowerCase() === effectId.toLowerCase()
  );

  if (semanticStyle) {
    const compiled = compileSemanticStyle(semanticStyle, scale);
    return {
      css: compiled.css,
      figma: {
        fills: compiled.figma.fills.map((f) => {
          if (f.type === "SOLID" && f.color) {
            return { type: "SOLID", color: f.color, opacity: f.opacity };
          }
          const fallback =
            f.gradientStops && f.gradientStops[0]
              ? f.gradientStops[0].color
              : { r: 1, g: 1, b: 1 };
          return {
            type: "SOLID",
            color: { r: fallback.r, g: fallback.g, b: fallback.b },
            opacity: f.opacity,
          };
        }),
        strokes: compiled.figma.strokes,
        strokeWeight: compiled.figma.strokeWeight,
        strokeAlign: "CENTER",
        effects: compiled.figma.effects,
      },
    };
  }

  // Normalize parameters
  const angle = Number(values.angle ?? 60);
  const rad = (angle * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);

  // ─────────────────────────────────────────────────────────────
  // 1. 3D SHADOW FAMILY (Warm Canvas, Basic Gel, Pop-Art, etc.)
  // ─────────────────────────────────────────────────────────────
  if (effectId.includes("warm-canvas") || effectId === "3d-warm-canvas" || effectId === "3d") {
    const frontColor = String(values.frontColor ?? "#FFA000");
    const extrusionColor = String(values.extrusionColor ?? "#E65100");
    const bevelHighlight = String(values.bevelHighlight ?? "#FFE082");
    const bevelShadow = String(values.bevelShadow ?? "#C2410C");
    const shadowColor = String(values.shadowColor ?? "#1E1B18");
    const depth = Math.max(2, Math.min(24, Number(values.depth ?? 10))) * scale;
    const shadowBlur = Number(values.shadowBlur ?? 16) * scale;
    const shadowOffset = Number(values.shadowOffset ?? 12) * scale;
    const rimWidth = Number(values.rimWidth ?? 0) * scale;
    const rimColor = String(values.rimColor ?? "#FFF8E1");

    // CSS Text-Shadow: Bevel Sheen + 1px-stepped Solid Extrusion + Ground Drop Shadow
    const cssShadows: string[] = [];
    cssShadows.push(`${(-cos * 1.5).toFixed(1)}px ${(-sin * 1.5).toFixed(1)}px 0px ${bevelHighlight}EE`);
    cssShadows.push(`${(cos * 1.5).toFixed(1)}px ${(sin * 1.5).toFixed(1)}px 0.5px ${bevelShadow}CC`);

    const steps = Math.max(3, Math.round(depth));
    for (let s = 1; s <= steps; s++) {
      cssShadows.push(`${(cos * s).toFixed(1)}px ${(sin * s).toFixed(1)}px 0px ${extrusionColor}`);
    }
    cssShadows.push(`${(cos * (depth + shadowOffset * 0.5)).toFixed(1)}px ${(sin * (depth + shadowOffset * 0.5)).toFixed(1)}px ${shadowBlur.toFixed(1)}px ${shadowColor}88`);
    cssShadows.push(`0px ${(depth * 0.4 + 2).toFixed(1)}px 4px rgba(0,0,0,0.25)`);

    // Figma Native Effects
    const figmaEffects: FigmaEffectDefinition["effects"] = [
      // Top-edge specular inner highlight
      {
        type: "INNER_SHADOW",
        color: { ...hexToFigmaRgb(bevelHighlight), a: 0.85 },
        offset: { x: -Math.round(cos * 1.5), y: -Math.round(sin * 1.5) },
        radius: 1,
        visible: true,
        blendMode: "NORMAL",
      },
      // Bottom-edge bevel inner shadow
      {
        type: "INNER_SHADOW",
        color: { ...hexToFigmaRgb(bevelShadow), a: 0.75 },
        offset: { x: Math.round(cos * 1.5), y: Math.round(sin * 1.5) },
        radius: 2,
        visible: true,
        blendMode: "NORMAL",
      },
      // Layered Drop Shadows simulating solid 3D extrusion
      {
        type: "DROP_SHADOW",
        color: { ...hexToFigmaRgb(extrusionColor), a: 1.0 },
        offset: { x: Math.round(cos * (depth * 0.33)), y: Math.round(sin * (depth * 0.33)) },
        radius: 0,
        visible: true,
        blendMode: "NORMAL",
      },
      {
        type: "DROP_SHADOW",
        color: { ...hexToFigmaRgb(extrusionColor), a: 1.0 },
        offset: { x: Math.round(cos * (depth * 0.66)), y: Math.round(sin * (depth * 0.66)) },
        radius: 0,
        visible: true,
        blendMode: "NORMAL",
      },
      {
        type: "DROP_SHADOW",
        color: { ...hexToFigmaRgb(extrusionColor), a: 1.0 },
        offset: { x: Math.round(cos * depth), y: Math.round(sin * depth) },
        radius: 0,
        visible: true,
        blendMode: "NORMAL",
      },
      // Soft Floor Cast Shadow
      {
        type: "DROP_SHADOW",
        color: { ...hexToFigmaRgb(shadowColor), a: 0.38 },
        offset: { x: Math.round(cos * (depth + shadowOffset)), y: Math.round(sin * (depth + shadowOffset)) },
        radius: Math.round(shadowBlur),
        visible: true,
        blendMode: "NORMAL",
      },
    ];

    return {
      css: {
        color: frontColor,
        WebkitTextStroke: rimWidth > 0 ? `${Math.max(1, Math.round(rimWidth))}px ${rimColor}` : undefined,
        paintOrder: "stroke fill",
        textShadow: cssShadows.join(", "),
      },
      figma: {
        fills: [{ type: "SOLID", color: hexToFigmaRgb(frontColor), opacity: 1.0 }],
        strokes: rimWidth > 0 ? [{ type: "SOLID", color: hexToFigmaRgb(rimColor), opacity: 1.0 }] : [],
        strokeWeight: rimWidth > 0 ? Math.max(1, Math.round(rimWidth)) : 0,
        strokeAlign: "CENTER",
        effects: figmaEffects,
      },
    };
  }

  // ─────────────────────────────────────────────────────────────
  // 2. FROSTED GLASS & GLASSMORPHISM (8 Distinct Architectural Styles)
  // ─────────────────────────────────────────────────────────────
  if (effectId.includes("glass") || effectId.includes("frost")) {
    const isIce = effectId.includes("ice");
    const isPrism = effectId.includes("prism");
    const isSmoked = effectId.includes("smoked") || effectId.includes("obsidian");
    const isAmber = effectId.includes("amber");
    const isCyber = effectId.includes("cyber");
    const isRose = effectId.includes("rose") || effectId.includes("quartz");
    const isFluted = effectId.includes("fluted") || effectId.includes("etched");

    // Tailored tint colors & opacities
    let tintColor = "#FFFFFF";
    let defaultOpacity = 16;
    let strokeColor = "#FFFFFF";
    let strokeOpacity = 0.6;
    let shadowColor = "#0F172A";
    let defaultBlur = 18;
    let innerHighlight = "#FFFFFF";
    let innerShade = "#000000";

    if (isIce) {
      tintColor = "#E0F2FE";
      defaultOpacity = 22;
      strokeColor = "#BAE6FD";
      strokeOpacity = 0.65;
      shadowColor = "#0284C7";
      defaultBlur = 26;
      innerHighlight = "#F0F9FF";
      innerShade = "#0284C7";
    } else if (isPrism) {
      tintColor = "#EDE9FE";
      defaultOpacity = 18;
      strokeColor = "#A855F7";
      strokeOpacity = 0.5;
      shadowColor = "#6D28D9";
      defaultBlur = 20;
      innerHighlight = "#F472B6"; // Pink chromatic sheen
      innerShade = "#06B6D4";     // Cyan chromatic reflection
    } else if (isSmoked) {
      tintColor = "#0F172A";
      defaultOpacity = 32;
      strokeColor = "#94A3B8";
      strokeOpacity = 0.4;
      shadowColor = "#000000";
      defaultBlur = 28;
      innerHighlight = "#FFFFFF";
      innerShade = "#000000";
    } else if (isAmber) {
      tintColor = "#F59E0B";
      defaultOpacity = 22;
      strokeColor = "#FDE68A";
      strokeOpacity = 0.65;
      shadowColor = "#78350F";
      defaultBlur = 18;
      innerHighlight = "#FEF3C7";
      innerShade = "#92400E";
    } else if (isCyber) {
      tintColor = "#042F2E";
      defaultOpacity = 28;
      strokeColor = "#22D3EE";
      strokeOpacity = 0.9;
      shadowColor = "#06B6D4";
      defaultBlur = 16;
      innerHighlight = "#67E8F9";
      innerShade = "#000000";
    } else if (isRose) {
      tintColor = "#F472B6";
      defaultOpacity = 22;
      strokeColor = "#FBCFE8";
      strokeOpacity = 0.6;
      shadowColor = "#831843";
      defaultBlur = 20;
      innerHighlight = "#FFFFFF";
      innerShade = "#9D174D";
    } else if (isFluted) {
      tintColor = "#FFFFFF";
      defaultOpacity = 15;
      strokeColor = "#E2E8F0";
      strokeOpacity = 0.75;
      shadowColor = "#0F172A";
      defaultBlur = 22;
      innerHighlight = "#FFFFFF";
      innerShade = "#0F172A";
    }

    const blurRadius = Math.round(Number(values.blur ?? defaultBlur) * scale);
    const opacity = Number(values.glassOpacity ?? defaultOpacity) / 100;
    const alphaHex = Math.round(opacity * 255).toString(16).padStart(2, "0");

    // CSS Shadows for Live Preview & Thumbnails
    const cssShadows: string[] = [];
    if (isPrism) {
      cssShadows.push(`-1px -1px 2px ${innerHighlight}CC`);
      cssShadows.push(`1px 2px 3px ${innerShade}88`);
      cssShadows.push(`0px 8px 22px ${shadowColor}4D`);
    } else if (isCyber) {
      cssShadows.push(`0px 0px 4px ${innerHighlight}`);
      cssShadows.push(`0px 0px 14px ${shadowColor}B3`);
      cssShadows.push(`0px 8px 20px rgba(0, 0, 0, 0.45)`);
    } else {
      cssShadows.push(`0px -1px 2px ${innerHighlight}CC`);
      cssShadows.push(`0px 2px 4px ${innerShade}4D`);
      cssShadows.push(`0px 8px 20px ${shadowColor}40`);
    }

    // Figma Native Effects Stack
    const figmaEffects: FigmaEffectDefinition["effects"] = [
      // 1. Native Background Blur (frosts whatever is behind the text in Figma!)
      {
        type: "BACKGROUND_BLUR",
        radius: blurRadius,
        visible: true,
      },
      // 2. Specular Top Edge Reflection
      {
        type: "INNER_SHADOW",
        color: { ...hexToFigmaRgb(innerHighlight), a: isPrism ? 0.8 : isSmoked ? 0.5 : 0.85 },
        offset: { x: isPrism ? -1 : 0, y: isFluted ? 0 : -1 },
        radius: isCyber ? 4 : 2,
        visible: true,
        blendMode: "NORMAL",
      },
      // 3. Internal Refraction Depth
      {
        type: "INNER_SHADOW",
        color: { ...hexToFigmaRgb(innerShade), a: isSmoked ? 0.6 : isCyber ? 0.5 : 0.35 },
        offset: { x: isPrism ? 1 : 0, y: isFluted ? 1 : 2 },
        radius: 3,
        visible: true,
        blendMode: "NORMAL",
      },
      // 4. Ground Shadow or Ambient Glow
      {
        type: "DROP_SHADOW",
        color: { ...hexToFigmaRgb(shadowColor), a: isCyber ? 0.65 : isSmoked ? 0.45 : 0.25 },
        offset: { x: 0, y: isCyber ? 0 : 8 },
        radius: isCyber ? 14 : 18,
        visible: true,
        blendMode: "NORMAL",
      },
    ];

    if (isCyber) {
      figmaEffects.push({
        type: "DROP_SHADOW",
        color: { r: 0, g: 0, b: 0, a: 0.45 },
        offset: { x: 0, y: 8 },
        radius: 20,
        visible: true,
        blendMode: "NORMAL",
      });
    }

    return {
      css: {
        color: `${tintColor}${alphaHex}`,
        WebkitTextStroke: `1.5px ${strokeColor}${Math.round(strokeOpacity * 255).toString(16).padStart(2, "0")}`,
        paintOrder: "stroke fill",
        backdropFilter: `blur(${blurRadius}px)`,
        textShadow: cssShadows.join(", "),
      },
      figma: {
        fills: [{ type: "SOLID", color: hexToFigmaRgb(tintColor), opacity }],
        strokes: [{ type: "SOLID", color: hexToFigmaRgb(strokeColor), opacity: strokeOpacity }],
        strokeWeight: Math.max(1, Math.round(1.5 * scale)),
        strokeAlign: "CENTER",
        effects: figmaEffects,
      },
    };
  }

  // ─────────────────────────────────────────────────────────────
  // 3. CHROME & LIQUID METALLIC (High contrast specular + contour)
  // ─────────────────────────────────────────────────────────────
  if (effectId.includes("chrome") || effectId.includes("metal") || effectId.includes("gold")) {
    const isGold = effectId.includes("gold");
    const frontColor = isGold ? "#F59E0B" : "#E2E8F0";
    const highlight = isGold ? "#FEF08A" : "#FFFFFF";
    const deepShade = isGold ? "#78350F" : "#0F172A";
    const rim = isGold ? "#B45309" : "#334155";

    const cssShadows = [
      `0px -2px 2px ${highlight}`,
      `0px 3px 4px ${deepShade}DD`,
      `0px 3px 0px ${rim}`,
      `0px 8px 16px rgba(15, 23, 42, 0.45)`,
    ];

    const figmaEffects: FigmaEffectDefinition["effects"] = [
      {
        type: "INNER_SHADOW",
        color: { ...hexToFigmaRgb(highlight), a: 1.0 },
        offset: { x: 0, y: -2 },
        radius: 2,
        visible: true,
        blendMode: "NORMAL",
      },
      {
        type: "INNER_SHADOW",
        color: { ...hexToFigmaRgb(deepShade), a: 0.85 },
        offset: { x: 0, y: 3 },
        radius: 4,
        visible: true,
        blendMode: "NORMAL",
      },
      {
        type: "DROP_SHADOW",
        color: { ...hexToFigmaRgb(rim), a: 1.0 },
        offset: { x: 0, y: 3 },
        radius: 0,
        visible: true,
        blendMode: "NORMAL",
      },
      {
        type: "DROP_SHADOW",
        color: { r: 0.05, g: 0.1, b: 0.15, a: 0.45 },
        offset: { x: 0, y: 8 },
        radius: 16,
        visible: true,
        blendMode: "NORMAL",
      },
    ];

    return {
      css: {
        color: frontColor,
        textShadow: cssShadows.join(", "),
      },
      figma: {
        fills: [{ type: "SOLID", color: hexToFigmaRgb(frontColor), opacity: 1.0 }],
        strokes: [],
        strokeWeight: 0,
        strokeAlign: "CENTER",
        effects: figmaEffects,
      },
    };
  }

  // ─────────────────────────────────────────────────────────────
  // 4. EMBOSSED, DEBOSSED & NEUMORPHIC
  // ─────────────────────────────────────────────────────────────
  if (effectId.includes("deboss") || effectId.includes("emboss") || effectId.includes("neumorph")) {
    const isDeboss = effectId.includes("deboss");
    const frontColor = isDeboss ? "#334155" : "#F1F5F9";
    const darkShade = "#0F172A";
    const lightHighlight = "#FFFFFF";

    const cssShadows = isDeboss
      ? [
          `0px 3px 3px ${darkShade}B3`,
          `0px -1px 1px ${lightHighlight}66`,
        ]
      : [
          `-2px -2px 4px ${lightHighlight}E6`,
          `2px 4px 6px ${darkShade}40`,
          `0px 1px 2px ${darkShade}30`,
        ];

    const figmaEffects: FigmaEffectDefinition["effects"] = isDeboss
      ? [
          // Stamped/Carved deep into the surface
          {
            type: "INNER_SHADOW",
            color: { ...hexToFigmaRgb(darkShade), a: 0.75 },
            offset: { x: 0, y: 3 },
            radius: 3,
            visible: true,
            blendMode: "NORMAL",
          },
          {
            type: "DROP_SHADOW",
            color: { ...hexToFigmaRgb(lightHighlight), a: 0.4 },
            offset: { x: 0, y: 1 },
            radius: 1,
            visible: true,
            blendMode: "NORMAL",
          },
        ]
      : [
          // Raised out of the surface (Emboss)
          {
            type: "INNER_SHADOW",
            color: { ...hexToFigmaRgb(darkShade), a: 0.35 },
            offset: { x: 0, y: 2 },
            radius: 2,
            visible: true,
            blendMode: "NORMAL",
          },
          {
            type: "DROP_SHADOW",
            color: { ...hexToFigmaRgb(lightHighlight), a: 0.85 },
            offset: { x: -2, y: -2 },
            radius: 4,
            visible: true,
            blendMode: "NORMAL",
          },
          {
            type: "DROP_SHADOW",
            color: { ...hexToFigmaRgb(darkShade), a: 0.3 },
            offset: { x: 2, y: 4 },
            radius: 6,
            visible: true,
            blendMode: "NORMAL",
          },
        ];

    return {
      css: {
        color: frontColor,
        textShadow: cssShadows.join(", "),
      },
      figma: {
        fills: [{ type: "SOLID", color: hexToFigmaRgb(frontColor), opacity: 1.0 }],
        strokes: [],
        strokeWeight: 0,
        strokeAlign: "CENTER",
        effects: figmaEffects,
      },
    };
  }

  // ─────────────────────────────────────────────────────────────
  // 5. GLOW, NEON & BLOOM (Multi-tier Drop Shadows)
  // ─────────────────────────────────────────────────────────────
  if (effectId.includes("neon") || effectId.includes("glow") || effectId.includes("cyber") || effectId.includes("bloom")) {
    const isCyan = effectId.includes("cyan") || effectId.includes("matrix");
    const glowColor = isCyan ? "#06B6D4" : "#EC4899";
    const coreColor = isCyan ? "#F0FDFA" : "#FDF2F8";
    const intensity = Number(values.intensity ?? 85) / 100;

    const cssShadows = [
      `0 0 ${Math.max(2, Math.round(4 * scale))}px ${glowColor}`,
      `0 0 ${Math.max(4, Math.round(16 * scale))}px ${glowColor}CC`,
      `0 0 ${Math.max(8, Math.round(40 * scale))}px ${glowColor}80`,
    ];

    const figmaEffects: FigmaEffectDefinition["effects"] = [
      {
        type: "DROP_SHADOW",
        color: { ...hexToFigmaRgb(glowColor), a: intensity },
        offset: { x: 0, y: 0 },
        radius: 4,
        visible: true,
        blendMode: "NORMAL",
      },
      {
        type: "DROP_SHADOW",
        color: { ...hexToFigmaRgb(glowColor), a: intensity * 0.8 },
        offset: { x: 0, y: 0 },
        radius: 16,
        visible: true,
        blendMode: "NORMAL",
      },
      {
        type: "DROP_SHADOW",
        color: { ...hexToFigmaRgb(glowColor), a: intensity * 0.5 },
        offset: { x: 0, y: 0 },
        radius: 40,
        visible: true,
        blendMode: "NORMAL",
      },
    ];

    return {
      css: {
        color: coreColor,
        textShadow: cssShadows.join(", "),
      },
      figma: {
        fills: [{ type: "SOLID", color: hexToFigmaRgb(coreColor), opacity: 1.0 }],
        strokes: [],
        strokeWeight: 0,
        strokeAlign: "CENTER",
        effects: figmaEffects,
      },
    };
  }

  // ─────────────────────────────────────────────────────────────
  // 6. POP, RETRO & GRAPHIC (Pop-art, Sticker, Retro)
  // ─────────────────────────────────────────────────────────────
  if (effectId.includes("pop") || effectId.includes("comic")) {
    const frontColor = "#FACC15";
    const strokeColor = "#0F172A";
    const cssShadows = [
      `3px 3px 0px #DC2626`,
      `6px 6px 0px #2563EB`,
      `9px 9px 0px #0F172A`,
    ];

    const figmaEffects: FigmaEffectDefinition["effects"] = [
      {
        type: "DROP_SHADOW",
        color: { ...hexToFigmaRgb("#DC2626"), a: 1.0 },
        offset: { x: 3, y: 3 },
        radius: 0,
        visible: true,
        blendMode: "NORMAL",
      },
      {
        type: "DROP_SHADOW",
        color: { ...hexToFigmaRgb("#2563EB"), a: 1.0 },
        offset: { x: 6, y: 6 },
        radius: 0,
        visible: true,
        blendMode: "NORMAL",
      },
      {
        type: "DROP_SHADOW",
        color: { ...hexToFigmaRgb("#0F172A"), a: 1.0 },
        offset: { x: 9, y: 9 },
        radius: 0,
        visible: true,
        blendMode: "NORMAL",
      },
    ];

    return {
      css: {
        color: frontColor,
        WebkitTextStroke: `2px ${strokeColor}`,
        paintOrder: "stroke fill",
        textShadow: cssShadows.join(", "),
      },
      figma: {
        fills: [{ type: "SOLID", color: hexToFigmaRgb(frontColor), opacity: 1.0 }],
        strokes: [{ type: "SOLID", color: hexToFigmaRgb(strokeColor), opacity: 1.0 }],
        strokeWeight: 2,
        strokeAlign: "CENTER",
        effects: figmaEffects,
      },
    };
  }

  // ─────────────────────────────────────────────────────────────
  // 7. RETRO SUNSET RIBBON (Stacked 70s stripes)
  // ─────────────────────────────────────────────────────────────
  if (effectId.includes("retro") || effectId.includes("ribbon")) {
    const frontColor = String(values.frontColor ?? "#FEF3C7");
    const cssShadows = [
      `2px 2px 0px #F59E0B`,
      `4px 4px 0px #DC2626`,
      `6px 6px 0px #1E3A8A`,
      `8px 8px 12px rgba(30, 58, 138, 0.4)`,
    ];

    const figmaEffects: FigmaEffectDefinition["effects"] = [
      {
        type: "DROP_SHADOW",
        color: { ...hexToFigmaRgb("#F59E0B"), a: 1.0 },
        offset: { x: 2 * scale, y: 2 * scale },
        radius: 0,
        visible: true,
        blendMode: "NORMAL",
      },
      {
        type: "DROP_SHADOW",
        color: { ...hexToFigmaRgb("#DC2626"), a: 1.0 },
        offset: { x: 4 * scale, y: 4 * scale },
        radius: 0,
        visible: true,
        blendMode: "NORMAL",
      },
      {
        type: "DROP_SHADOW",
        color: { ...hexToFigmaRgb("#1E3A8A"), a: 1.0 },
        offset: { x: 6 * scale, y: 6 * scale },
        radius: 0,
        visible: true,
        blendMode: "NORMAL",
      },
      {
        type: "DROP_SHADOW",
        color: { ...hexToFigmaRgb("#1E3A8A"), a: 0.4 },
        offset: { x: 8 * scale, y: 8 * scale },
        radius: 12 * scale,
        visible: true,
        blendMode: "NORMAL",
      },
    ];

    return {
      css: {
        color: frontColor,
        textShadow: cssShadows.join(", "),
      },
      figma: {
        fills: [{ type: "SOLID", color: hexToFigmaRgb(frontColor), opacity: 1.0 }],
        strokes: [],
        strokeWeight: 0,
        strokeAlign: "CENTER",
        effects: figmaEffects,
      },
    };
  }

  // ─────────────────────────────────────────────────────────────
  // 8. CLAYMORPHISM & PUFFY 3D (Bubblegum clay, marshmallow)
  // ─────────────────────────────────────────────────────────────
  if (effectId.includes("clay") || effectId.includes("bubble") || effectId.includes("puffy")) {
    const frontColor = String(values.frontColor ?? "#F472B6");
    const highlightColor = String(values.highlightColor ?? "#FFFFFF");
    const shadowColor = String(values.shadowColor ?? "#BE185D");

    const cssShadows: string[] = [
      `-2px -2px 4px rgba(255,255,255,0.85)`,
      `2px 4px 6px ${shadowColor}88`,
      `0px 10px 18px rgba(190, 24, 93, 0.35)`,
    ];

    const figmaEffects: FigmaEffectDefinition["effects"] = [
      {
        type: "INNER_SHADOW",
        color: { ...hexToFigmaRgb(highlightColor), a: 0.9 },
        offset: { x: -3 * scale, y: -3 * scale },
        radius: 6 * scale,
        spread: 0,
        visible: true,
        blendMode: "NORMAL",
      },
      {
        type: "INNER_SHADOW",
        color: { ...hexToFigmaRgb(shadowColor), a: 0.65 },
        offset: { x: 3 * scale, y: 5 * scale },
        radius: 8 * scale,
        spread: 0,
        visible: true,
        blendMode: "NORMAL",
      },
      {
        type: "DROP_SHADOW",
        color: { ...hexToFigmaRgb(shadowColor), a: 0.35 },
        offset: { x: 0, y: 10 * scale },
        radius: 18 * scale,
        spread: 0,
        visible: true,
        blendMode: "NORMAL",
      },
      {
        type: "DROP_SHADOW",
        color: { r: 0.05, g: 0.08, b: 0.15, a: 0.15 },
        offset: { x: 0, y: 4 * scale },
        radius: 6 * scale,
        spread: 0,
        visible: true,
        blendMode: "NORMAL",
      },
    ];

    return {
      css: {
        color: frontColor,
        textShadow: cssShadows.join(", "),
      },
      figma: {
        fills: [{ type: "SOLID", color: hexToFigmaRgb(frontColor), opacity: 1.0 }],
        strokes: [],
        strokeWeight: 0,
        strokeAlign: "CENTER",
        effects: figmaEffects,
      },
    };
  }

  // ─────────────────────────────────────────────────────────────
  // 9. HOLOGRAPHIC & IRIDESCENT
  // ─────────────────────────────────────────────────────────────
  if (effectId.includes("holo") || effectId.includes("iridescent")) {
    const frontColor = "#FAF5FF";
    const cssShadows = [
      `0 0 6px #C084FC`,
      `0 0 14px #38BDF8`,
      `0 0 24px rgba(192, 132, 252, 0.5)`,
      `0 4px 12px rgba(15, 23, 42, 0.4)`,
    ];

    const figmaEffects: FigmaEffectDefinition["effects"] = [
      {
        type: "INNER_SHADOW",
        color: { ...hexToFigmaRgb("#38BDF8"), a: 0.8 },
        offset: { x: -2 * scale, y: -2 * scale },
        radius: 4 * scale,
        spread: 0,
        visible: true,
        blendMode: "NORMAL",
      },
      {
        type: "INNER_SHADOW",
        color: { ...hexToFigmaRgb("#C084FC"), a: 0.9 },
        offset: { x: 2 * scale, y: 2 * scale },
        radius: 5 * scale,
        spread: 0,
        visible: true,
        blendMode: "NORMAL",
      },
      {
        type: "DROP_SHADOW",
        color: { ...hexToFigmaRgb("#C084FC"), a: 0.7 },
        offset: { x: 0, y: 0 },
        radius: 8 * scale,
        visible: true,
        blendMode: "NORMAL",
      },
      {
        type: "DROP_SHADOW",
        color: { ...hexToFigmaRgb("#38BDF8"), a: 0.6 },
        offset: { x: 0, y: 2 * scale },
        radius: 16 * scale,
        visible: true,
        blendMode: "NORMAL",
      },
      {
        type: "DROP_SHADOW",
        color: { r: 0.05, g: 0.08, b: 0.15, a: 0.4 },
        offset: { x: 0, y: 6 * scale },
        radius: 12 * scale,
        visible: true,
        blendMode: "NORMAL",
      },
    ];

    return {
      css: {
        color: frontColor,
        textShadow: cssShadows.join(", "),
      },
      figma: {
        fills: [{ type: "SOLID", color: hexToFigmaRgb(frontColor), opacity: 1.0 }],
        strokes: [{ type: "SOLID", color: hexToFigmaRgb("#E9D5FF"), opacity: 0.8 }],
        strokeWeight: 1,
        strokeAlign: "CENTER",
        effects: figmaEffects,
      },
    };
  }

  // Default clean shadow fallback
  const frontColor = String(values.frontColor ?? "#FFFFFF");
  const shadowColor = String(values.shadowColor ?? "#0F172A");
  const distance = Number(values.distance ?? 20) * scale;
  const blur = Number(values.blur ?? 25) * scale;

  return {
    css: {
      color: frontColor,
      textShadow: `0 1px 2px rgba(0,0,0,0.15), ${(cos * distance).toFixed(1)}px ${(sin * distance).toFixed(1)}px ${blur.toFixed(1)}px ${shadowColor}99`,
    },
    figma: {
      fills: [{ type: "SOLID", color: hexToFigmaRgb(frontColor), opacity: 1.0 }],
      strokes: [],
      strokeWeight: 0,
      strokeAlign: "CENTER",
      effects: [
        {
          type: "DROP_SHADOW",
          color: { ...hexToFigmaRgb(shadowColor), a: 0.6 },
          offset: { x: Math.round(cos * distance), y: Math.round(sin * distance) },
          radius: Math.round(blur),
          visible: true,
          blendMode: "NORMAL",
        },
      ],
    },
  };
}

/**
 * Helper to get CSS style object for live preview or thumbnails
 */
export function getSharedEffectStyle(
  effectId: string,
  values: EffectValues,
  scale: number = 1.0
): ComputedCssResult {
  return getEffectSpecifications(effectId, values, scale).css;
}
