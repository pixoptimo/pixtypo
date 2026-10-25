import { SemanticTypographyStyle } from "../../shared/types/semanticStyle";
import { hexToFigmaRgb, FigmaEffectDefinition, ComputedCssResult } from "../../shared/utils/effectStyling";

export interface CompiledFigmaStyle {
  fills: Array<{
    type: "SOLID" | "GRADIENT_LINEAR";
    color?: { r: number; g: number; b: number };
    opacity?: number;
    gradientTransform?: [[number, number, number], [number, number, number]];
    gradientStops?: Array<{
      position: number;
      color: { r: number; g: number; b: number; a: number };
    }>;
  }>;
  strokes: Array<{
    type: "SOLID";
    color: { r: number; g: number; b: number };
    opacity?: number;
  }>;
  strokeWeight: number;
  strokeAlign: "CENTER";
  effects: FigmaEffectDefinition["effects"];
  letterSpacing?: { value: number; unit: "PERCENT" };
  lineHeight?: { value: number; unit: "PERCENT" };
}

export function getGradientTransformForAngle(angleDeg: number): [[number, number, number], [number, number, number]] {
  const rad = (angleDeg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);

  return [
    [cos, -sin, 0.5 - 0.5 * (cos - sin)],
    [sin, cos, 0.5 - 0.5 * (sin + cos)],
  ];
}

/**
 * Compiles a SemanticTypographyStyle into both Figma Native Payload and CSS Preview Representation
 */
export function compileSemanticStyle(
  style: SemanticTypographyStyle,
  scale: number = 1.0
): { css: ComputedCssResult; figma: CompiledFigmaStyle } {
  const { appearance, typography, figmaSpecs } = style;

  // 1. Build Figma Fills
  const figmaFills: CompiledFigmaStyle["fills"] = [];

  if (appearance.fillType === "gradient" && appearance.colors.length > 0) {
    const angle = appearance.gradientAngle ?? 135;
    const stopsCount = appearance.colors.length;
    const gradientStops = appearance.colors.map((hex, idx) => {
      const rgb = hexToFigmaRgb(hex);
      const pos =
        appearance.colorStops && appearance.colorStops[idx] !== undefined
          ? appearance.colorStops[idx] / 100
          : idx / (stopsCount - 1 || 1);
      const alpha = appearance.opacity ?? 1.0;
      return {
        position: pos,
        color: { ...rgb, a: alpha },
      };
    });

    figmaFills.push({
      type: "GRADIENT_LINEAR",
      opacity: appearance.opacity ?? 1.0,
      gradientTransform: getGradientTransformForAngle(angle),
      gradientStops,
    });
  } else {
    const hex = appearance.colors[0] || "#FFFFFF";
    figmaFills.push({
      type: "SOLID",
      color: hexToFigmaRgb(hex),
      opacity: appearance.opacity ?? 1.0,
    });
  }

  // 2. Build Figma Strokes
  const figmaStrokes: CompiledFigmaStyle["strokes"] = [];
  let strokeWeight = 0;

  if (appearance.stroke && appearance.stroke.enabled && appearance.stroke.width > 0) {
    strokeWeight = Math.max(1, Math.round(appearance.stroke.width * scale));
    figmaStrokes.push({
      type: "SOLID",
      color: hexToFigmaRgb(appearance.stroke.color),
      opacity: appearance.stroke.opacity ?? 1.0,
    });
  }

  // 3. Build Figma Effects
  const figmaEffects: FigmaEffectDefinition["effects"] = [];

  // Background Blur
  if (figmaSpecs.backgroundBlur && figmaSpecs.backgroundBlur > 0) {
    figmaEffects.push({
      type: "BACKGROUND_BLUR",
      radius: Math.round(figmaSpecs.backgroundBlur * scale),
      visible: true,
    });
  }

  // Layer Blur
  if (figmaSpecs.layerBlur && figmaSpecs.layerBlur > 0) {
    figmaEffects.push({
      type: "LAYER_BLUR",
      radius: Math.round(figmaSpecs.layerBlur * scale),
      visible: true,
    });
  }

  // Inner Shadows
  if (figmaSpecs.innerShadows) {
    for (const is of figmaSpecs.innerShadows) {
      figmaEffects.push({
        type: "INNER_SHADOW",
        color: { ...hexToFigmaRgb(is.color), a: is.opacity },
        offset: { x: Math.round(is.x * scale), y: Math.round(is.y * scale) },
        radius: Math.max(1, Math.round(is.blur * scale)),
        spread: Math.round((is.spread ?? 0) * scale),
        visible: true,
        blendMode: "NORMAL",
      });
    }
  }

  // Drop Shadows
  if (figmaSpecs.dropShadows) {
    for (const ds of figmaSpecs.dropShadows) {
      figmaEffects.push({
        type: "DROP_SHADOW",
        color: { ...hexToFigmaRgb(ds.color), a: ds.opacity },
        offset: { x: Math.round(ds.x * scale), y: Math.round(ds.y * scale) },
        radius: Math.round(ds.blur * scale),
        spread: Math.round((ds.spread ?? 0) * scale),
        visible: true,
        blendMode: "NORMAL",
      });
    }
  }

  // 4. Build CSS Representation for Preview & Thumbnails
  const cssShadows: string[] = [];

  // Emulate drop shadows
  if (figmaSpecs.dropShadows) {
    for (const ds of figmaSpecs.dropShadows) {
      const alphaHex = Math.round(Math.min(1, Math.max(0, ds.opacity)) * 255)
        .toString(16)
        .padStart(2, "0");
      cssShadows.push(
        `${(ds.x * scale).toFixed(1)}px ${(ds.y * scale).toFixed(1)}px ${(ds.blur * scale).toFixed(1)}px ${ds.color}${alphaHex}`
      );
    }
  }

  // Emulate inner shadows via subtle directional specular shadows in CSS
  if (figmaSpecs.innerShadows) {
    for (const is of figmaSpecs.innerShadows) {
      const alphaHex = Math.round(Math.min(1, Math.max(0, is.opacity * 0.8)) * 255)
        .toString(16)
        .padStart(2, "0");
      cssShadows.push(
        `${(is.x * scale * 0.8).toFixed(1)}px ${(is.y * scale * 0.8).toFixed(1)}px ${(is.blur * scale * 0.6).toFixed(1)}px ${is.color}${alphaHex}`
      );
    }
  }

  // Special style-specific CSS enhancements
  let cssColor = appearance.colors[0];
  let background: string | undefined = undefined;
  let webkitBackgroundClip: string | undefined = undefined;
  let webkitTextFillColor: string | undefined = undefined;
  let filter: string | undefined = undefined;
  let backdropFilter: string | undefined = undefined;

  if (appearance.fillType === "gradient" && appearance.colors.length > 1) {
    const angle = appearance.gradientAngle ?? 135;
    const stops = appearance.colors
      .map((c, i) => {
        const pos =
          appearance.colorStops && appearance.colorStops[i] !== undefined
            ? appearance.colorStops[i]
            : (i / (appearance.colors.length - 1)) * 100;
        return `${c} ${pos}%`;
      })
      .join(", ");
    background = `linear-gradient(${angle}deg, ${stops})`;
    webkitBackgroundClip = "text";
    webkitTextFillColor = "transparent";
    cssColor = "transparent";
  }

  if (style.id === "neon-glow") {
    cssColor = "#FFFFFF";
    cssShadows.length = 0;
    cssShadows.push(`0 0 4px #00FFFF`, `0 0 12px #00FFFF`, `0 0 24px #00D9FF`, `0 0 40px #0077FF`);
  }

  if (style.id === "glitch") {
    cssColor = "#FFFFFF";
    cssShadows.length = 0;
    cssShadows.push(`-3px 0 0 rgba(255, 0, 60, 0.8)`, `3px 0 0 rgba(0, 229, 255, 0.8)`, `0 4px 8px rgba(0,0,0,0.4)`);
  }

  if (style.id === "paper-print") {
    cssColor = "#171717";
    filter = "contrast(1.2) brightness(0.95)";
  }

  if (style.id === "soft-glass") {
    backdropFilter = "blur(12px)";
  }

  const strokeCss =
    appearance.stroke && appearance.stroke.enabled && appearance.stroke.width > 0
      ? `${(appearance.stroke.width * scale).toFixed(1)}px ${appearance.stroke.color}`
      : undefined;

  return {
    figma: {
      fills: figmaFills,
      strokes: figmaStrokes,
      strokeWeight,
      strokeAlign: "CENTER",
      effects: figmaEffects,
      letterSpacing: { value: typography.letterSpacing, unit: "PERCENT" },
      lineHeight: typography.lineHeight ? { value: typography.lineHeight, unit: "PERCENT" } : undefined,
    },
    css: {
      color: cssColor,
      backgroundColor: background,
      WebkitTextStroke: strokeCss,
      paintOrder: "stroke fill",
      textShadow: cssShadows.length > 0 ? cssShadows.join(", ") : undefined,
      filter,
      backdropFilter,
    },
  };
}
