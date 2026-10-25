import { TypographyEffect, EffectParameter } from "../../shared/types/effect";
import { MASTER_EFFECTS_CATALOG } from "./catalog";

export const EFFECTS_REGISTRY: TypographyEffect[] = [
  ...MASTER_EFFECTS_CATALOG,
];

export function getDefaultEffectValues(
  effect: TypographyEffect
): Record<string, number | string | boolean> {
  const values: Record<string, number | string | boolean> = {};
  for (const param of effect.parameters) {
    values[param.id] = param.defaultValue;
  }
  return values;
}

export function getEffectById(id: string): TypographyEffect | undefined {
  return EFFECTS_REGISTRY.find((e) => e.id === id);
}

export function getEffectsByCategory(category: string): TypographyEffect[] {
  if (category === "All") return EFFECTS_REGISTRY;
  return EFFECTS_REGISTRY.filter((e) => e.category === category);
}
