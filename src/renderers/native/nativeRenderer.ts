import { EffectValues } from "../../shared/types/effect";
import { getEffectSpecifications } from "../../shared/utils/effectStyling";

export function hexToRgb(hex: string): { r: number; g: number; b: number } {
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

export function applyNativeEffect(
  node: TextNode,
  effectId: string,
  values: EffectValues
): TextNode {
  const spec = getEffectSpecifications(effectId, values, 1.0);
  const { figma: figmaSpec } = spec;

  // 1. Apply Fills (Solid or Translucent for Glass)
  if (figmaSpec.fills && figmaSpec.fills.length > 0) {
    node.fills = figmaSpec.fills.map((f) => ({
      type: "SOLID" as const,
      color: f.color,
      opacity: f.opacity !== undefined ? f.opacity : 1.0,
    }));
  }

  // 2. Apply Strokes (Centered for Figma TextNode compliance)
  if (figmaSpec.strokes && figmaSpec.strokes.length > 0 && figmaSpec.strokeWeight > 0) {
    node.strokes = figmaSpec.strokes.map((s) => ({
      type: "SOLID" as const,
      color: s.color,
      opacity: s.opacity !== undefined ? s.opacity : 1.0,
    }));
    node.strokeWeight = figmaSpec.strokeWeight;
    node.strokeAlign = "CENTER";
  } else {
    node.strokes = [];
    node.strokeWeight = 0;
  }

  // 3. Apply Stacked Native Effects (Drop Shadows, Inner Shadows, Background Blur, Layer Blur)
  if (figmaSpec.effects && figmaSpec.effects.length > 0) {
    node.effects = figmaSpec.effects.map((e) => {
      if (e.type === "BACKGROUND_BLUR" || e.type === "LAYER_BLUR") {
        return {
          type: e.type,
          radius: e.radius,
          visible: e.visible !== false,
        } as BlurEffect;
      }
      return {
        type: e.type,
        color: e.color || { r: 0, g: 0, b: 0, a: 0.5 },
        offset: e.offset || { x: 0, y: 0 },
        radius: e.radius,
        spread: e.spread || 0,
        visible: e.visible !== false,
        blendMode: e.blendMode || "NORMAL",
      } as DropShadowEffect | InnerShadowEffect;
    });
  }

  // Keep node as active selection in Figma
  figma.currentPage.selection = [node];
  return node;
}
