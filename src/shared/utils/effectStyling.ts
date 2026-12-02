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
  _values: EffectValues = {},
  scale: number = 1.0
): { css: ComputedCssResult; figma: FigmaEffectDefinition } {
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

  return {
    css: {
      color: "#FFFFFF",
    },
    figma: {
      fills: [{ type: "SOLID", color: { r: 1, g: 1, b: 1 }, opacity: 1.0 }],
      strokes: [],
      strokeWeight: 0,
      strokeAlign: "CENTER",
      effects: [],
    },
  };
}

/**
 * Helper to get CSS style object for live preview or thumbnails
 */
export function getSharedEffectStyle(
  effectId: string,
  values: EffectValues = {},
  scale: number = 1.0
): ComputedCssResult {
  return getEffectSpecifications(effectId, values, scale).css;
}
