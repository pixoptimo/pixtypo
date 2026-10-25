import { TypographyEffect } from "../../shared/types/effect";
import { V1_TYPOGRAPHY_STYLES } from "../styles/styleLibrary";

/**
 * MASTER_EFFECTS_CATALOG
 * Exactly 12 priority styles from the official Typography Style Library V1 specification.
 */
export const MASTER_EFFECTS_CATALOG: TypographyEffect[] = V1_TYPOGRAPHY_STYLES.map((s) => {
  // Category mapping
  let category: TypographyEffect["category"] = "Popular";
  if (s.id === "candy-pop" || s.id === "sticker" || s.id === "glitch") {
    category = "Graphic";
  } else if (s.id === "jelly" || s.id === "soft-glass") {
    category = "Glass";
  } else if (s.id === "puffy" || s.id === "emboss" || s.id === "liquid-melt") {
    category = "3D";
  } else if (s.id === "neon-glow" || s.id === "holographic") {
    category = "Glow";
  } else if (s.id === "chrome") {
    category = "Metallic";
  } else if (s.id === "paper-print") {
    category = "Editorial";
  }

  return {
    id: s.id,
    index: s.index,
    name: s.name,
    tagline: s.tagline,
    mainLook: s.mainLook,
    category,
    tier: "free",
    renderer: "native",
    starred: s.starred,
    difficulty: s.difficulty,
    fontFamily: s.typography.fontFamily,
    weight: s.typography.weight,
    letterSpacing: s.typography.letterSpacing,
    accentColor: s.appearance.colors[0],
    previewGradient:
      s.appearance.fillType === "gradient"
        ? `linear-gradient(${s.appearance.gradientAngle ?? 135}deg, ${s.appearance.colors.join(", ")})`
        : undefined,
    parameters: [],
  };
});
