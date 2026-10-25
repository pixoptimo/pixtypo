export type Engine3DCollection =
  | "puffy-bevel"
  | "metallic"
  | "retro-pop"
  | "glow-glass";

export interface Preset3DConfig {
  id: string;
  name: string;
  tagline: string;
  collection: Engine3DCollection;
  tier: "free" | "pro";
  previewGradient: string;
  accentColor: string;
  defaultValues: {
    // Face & Bevel
    frontColor: string;
    bevelHighlight: string;
    bevelShadow: string;
    bevelIntensity: number; // 0 - 100%

    // Accent Contour Rim
    hasRim: boolean;
    rimColor: string;
    rimWidth: number; // px

    // 3D Extrusion
    depth: number; // 5 - 80 px
    angle: number; // 0 - 360 deg
    extrusionColor: string;
    extrusionDarkening: number; // 0 - 50% falloff
    stepsCount?: number;

    // Optional Secondary Ribbon (like Retro/Habit)
    hasRibbon?: boolean;
    ribbonColor1?: string;
    ribbonColor2?: string;

    // Ground Shadow
    shadowColor: string;
    shadowBlur: number;
    shadowOffset: number;
    floorReflection?: boolean;
  };
}
