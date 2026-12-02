export interface SemanticTypographyStyle {
  id: string; // e.g. "01-candy-pop"
  index: string; // "01"
  name: string; // "Candy Pop"
  tagline: string; // "Cute, colorful, soft typography"
  mainLook: string; // "Cute, colorful, soft"
  difficulty: "Easy" | "Medium" | "Advanced";
  starred: boolean; // ⭐

  typography: {
    fontFamily: string; // "Rounded (e.g. Poppins)"
    weight: number; // 700
    letterSpacing: number; // -1 (% in Figma)
    lineHeight?: number; // 100 (% in Figma)
  };

  appearance: {
    fillType: "solid" | "gradient";
    gradientAngle?: number; // e.g. 135, 180
    colors: string[]; // hex colors
    colorStops?: number[]; // [0, 45, 100]
    opacity?: number;
    stroke?: {
      enabled: boolean;
      width: number;
      color: string;
      opacity: number;
    };
  };

  material?: {
    glass?: number; // 0..1
    gloss?: number; // 0..1
    transparency?: number; // 0..1
    frost?: number;
    refraction?: number;
    dispersion?: number;
    roughness?: number;
    lightAngle?: number;
    lightIntensity?: number;
  };

  depth?: {
    depth?: number;
    softness?: number;
    inflation?: number;
    shadow?: number;
  };

  texture?: {
    type?: "none" | "paper" | "noise";
    noise?: number; // 0.04 (4%)
    amount?: number;
    scale?: number;
  };

  distortion?: {
    type?: "none" | "glitch" | "melt";
    rgbSplit?: number;
    amount?: number;
    frequency?: number;
  };

  figmaSpecs: {
    innerShadows?: Array<{
      x: number;
      y: number;
      blur: number;
      spread?: number;
      color: string;
      opacity: number;
    }>;
    dropShadows?: Array<{
      x: number;
      y: number;
      blur: number;
      spread?: number;
      color: string;
      opacity: number;
    }>;
    backgroundBlur?: number;
    layerBlur?: number;
  };
}
