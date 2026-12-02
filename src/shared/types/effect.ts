export type EffectTier = "free" | "pro";

export type EffectCategory =
  | "All"
  | "Popular"
  | "3D"
  | "Glass"
  | "Glow"
  | "Metallic"
  | "Graphic"
  | "Editorial";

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
  index: string; // "01", "02", ... "12"
  name: string;
  tagline: string;
  mainLook: string;
  category: EffectCategory;
  tier: EffectTier;
  renderer: "native" | "layered";
  parameters: EffectParameter[];
  starred?: boolean;
  difficulty?: "Easy" | "Medium" | "Advanced";
  fontFamily?: string;
  weight?: number;
  letterSpacing?: number;
  previewGradient?: string;
  accentColor?: string;
}

export type EffectValues = Record<string, number | string | boolean>;
