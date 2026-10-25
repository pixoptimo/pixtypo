import { EffectValues } from "../../shared/types/effect";
import { V1_TYPOGRAPHY_STYLES } from "../../core/styles/styleLibrary";
import { compileSemanticStyle } from "../../core/engine/styleCompiler";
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
  values: EffectValues = {}
): TextNode {
  // 1. Check if effect is one of the V1 Semantic Styles
  const semanticStyle = V1_TYPOGRAPHY_STYLES.find(
    (s) => s.id === effectId || s.index === effectId || s.name.toLowerCase() === effectId.toLowerCase()
  );

  if (semanticStyle) {
    const compiled = compileSemanticStyle(semanticStyle, 1.0);
    const { figma: figmaSpec } = compiled;

    // Apply Fills
    if (figmaSpec.fills && figmaSpec.fills.length > 0) {
      const paints: Paint[] = [];
      for (const fill of figmaSpec.fills) {
        if (fill.type === "GRADIENT_LINEAR" && fill.gradientStops && fill.gradientTransform) {
          paints.push({
            type: "GRADIENT_LINEAR",
            gradientTransform: fill.gradientTransform,
            gradientStops: fill.gradientStops.map((st) => ({
              position: st.position,
              color: {
                r: st.color.r,
                g: st.color.g,
                b: st.color.b,
                a: st.color.a !== undefined ? st.color.a : 1.0,
              },
            })),
            opacity: fill.opacity !== undefined ? fill.opacity : 1.0,
          });
        } else if (fill.color) {
          paints.push({
            type: "SOLID",
            color: fill.color,
            opacity: fill.opacity !== undefined ? fill.opacity : 1.0,
          });
        }
      }
      if (paints.length > 0) {
        node.fills = paints;
      }
    }

    // Apply Strokes (Centered)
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

    // Apply Native Stacked Effects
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

    // Apply Typography Tracking / Letter Spacing
    if (figmaSpec.letterSpacing !== undefined) {
      node.letterSpacing = figmaSpec.letterSpacing;
    }

    // Apply Line Height if specified
    if (figmaSpec.lineHeight !== undefined) {
      node.lineHeight = figmaSpec.lineHeight;
    }

    figma.currentPage.selection = [node];
    return node;
  }

  // Fallback to legacy getEffectSpecifications
  const spec = getEffectSpecifications(effectId, values, 1.0);
  const { figma: figmaSpec } = spec;

  if (figmaSpec.fills && figmaSpec.fills.length > 0) {
    node.fills = figmaSpec.fills.map((f) => ({
      type: "SOLID" as const,
      color: f.color,
      opacity: f.opacity !== undefined ? f.opacity : 1.0,
    }));
  }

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

  figma.currentPage.selection = [node];
  return node;
}
