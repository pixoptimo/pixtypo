export type EffectTier = "free" | "pro";

export type EffectCategory =
  | "All"
  | "3D"
  | "Glass"
  | "Metallic"
  | "Clay"
  | "Emboss"
  | "Glow"
  | "Pop"
  | "Shadow"
  | "Outline"
  | "Retro"
  | "Sticker";

export type ParameterType = "slider" | "color" | "toggle";

export interface EffectParameter {
  id: string;
  label: string;
  description?: string;
  type: ParameterType;
  min?: number;
  max?: number;
  step?: number;
  unit?: string; // e.g. "px", "°", "%"
  defaultValue: number | string | boolean;
  isPro?: boolean;
  tab?: "style" | "color" | "shadow";
}

export interface TypographyEffect {
  id: string;
  name: string;
  tagline: string;
  category: EffectCategory;
  tier: EffectTier;
  renderer: "native" | "layered";
  parameters: EffectParameter[];
  previewGradient?: string;
  accentColor?: string;
}

export type EffectValues = Record<string, number | string | boolean>;
