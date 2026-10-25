import { EffectValues } from "../../shared/types/effect";
import { hexToRgb } from "../native/nativeRenderer";

/**
 * Safely unparents a text node from any previous Pixtypo group without deleting the text node.
 * Returns the stable parent container and the insertion index.
 */
function prepareTargetParent(node: TextNode): { parent: BaseNode & ChildrenMixin; index: number } {
  let targetParent = node.parent as (BaseNode & ChildrenMixin) | null;
  if (!targetParent) {
    throw new Error("Text node has no parent.");
  }

  // If node is currently inside a Pixtypo group, clean up old sibling clones and hoist node back out
  if (targetParent.type === "GROUP" && targetParent.getPluginData("pixtypo_managed") === "true") {
    const oldGroup = targetParent as GroupNode;
    const grandParent = oldGroup.parent as (BaseNode & ChildrenMixin) | null;
    if (grandParent) {
      const groupIdx = grandParent.children.indexOf(oldGroup);

      // Remove previous clones
      for (const child of [...oldGroup.children]) {
        if (child !== node) {
          child.remove();
        }
      }

      // Move original node back up to the grandparent
      grandParent.insertChild(groupIdx, node);
      oldGroup.remove();
      return { parent: grandParent, index: groupIdx };
    }
  }

  const index = targetParent.children.indexOf(node);
  return { parent: targetParent, index };
}

export function applyLayeredEffect(
  node: TextNode,
  effectId: string,
  values: EffectValues
): SceneNode {
  const { parent, index } = prepareTargetParent(node);
  const baseX = node.x;
  const baseY = node.y;

  // ─── 3D Compound Engine (All 24 Presets + Custom 3D) ───
  if (effectId.startsWith("3d") || effectId === "3d") {
    const rawDepth = Number(values.depth ?? 10);
    const depth = Math.max(2, Math.min(28, rawDepth));
    const angle = Number(values.angle ?? 60);

    const frontColor = String(values.frontColor ?? "#FFA000");
    const extrusionColor = String(values.extrusionColor ?? values.sideColor ?? "#E65100");
    const bevelHighlight = String(values.bevelHighlight ?? "#FFE082");
    const bevelShadow = String(values.bevelShadow ?? "#C2410C");
    const bevelIntensity = Number(values.bevelIntensity ?? 80) / 100;

    const hasRim = Boolean(values.hasRim ?? false);
    const rimColor = String(values.rimColor ?? "#FFF8E1");
    const rimWidth = Number(values.rimWidth ?? 2);

    const hasRibbon = Boolean(values.hasRibbon ?? false);
    const ribbonColor1 = String(values.ribbonColor1 ?? "#F59E0B");
    const ribbonColor2 = String(values.ribbonColor2 ?? "#DC2626");

    const shadowColor = String(values.shadowColor ?? "#1E1B18");
    const shadowBlur = Number(values.shadowBlur ?? 16);
    const shadowOffset = Number(values.shadowOffset ?? values.shadow ?? 12);

    const rad = (angle * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);

    const frontRgb = hexToRgb(frontColor);
    const extRgb = hexToRgb(extrusionColor);
    const highlightRgb = hexToRgb(bevelHighlight);
    const bevelShadowRgb = hexToRgb(bevelShadow);
    const shadowRgb = hexToRgb(shadowColor);

    // Continuous 1px stepped extrusion clones (capped to 12 for high performance in Figma)
    const steps = Math.max(3, Math.min(12, Math.round(depth)));
    const layers: TextNode[] = [];

    // Stepped extrusion layers from back (bottom) to front
    for (let i = steps; i >= 1; i--) {
      const clone = node.clone();
      const factor = i / steps;
      clone.x = baseX + cos * depth * factor;
      clone.y = baseY + sin * depth * factor;
      clone.name = `3D Extrusion ${i}`;

      let fillRgb = extRgb;
      if (hasRibbon && steps >= 4) {
        if (i <= Math.round(steps * 0.35)) {
          fillRgb = hexToRgb(ribbonColor1);
        } else if (i <= Math.round(steps * 0.7)) {
          fillRgb = hexToRgb(ribbonColor2);
        }
      }

      // Progressive darkening falloff towards base
      const shade = 1 - factor * 0.25;
      clone.fills = [
        {
          type: "SOLID",
          color: { r: fillRgb.r * shade, g: fillRgb.g * shade, b: fillRgb.b * shade },
        },
      ];
      clone.strokes = [];

      // Base layer: compound ground drop shadow + ambient occlusion
      if (i === steps) {
        clone.effects = [
          {
            type: "DROP_SHADOW",
            color: { ...shadowRgb, a: 0.38 },
            offset: { x: Math.round(cos * shadowOffset), y: Math.round(sin * shadowOffset) },
            radius: Math.round(shadowBlur),
            spread: 0,
            visible: true,
            blendMode: "NORMAL",
          },
          {
            type: "DROP_SHADOW",
            color: { r: 0, g: 0, b: 0, a: 0.25 },
            offset: { x: 0, y: Math.round(depth * 0.4 + 2) },
            radius: 4,
            spread: 0,
            visible: true,
            blendMode: "NORMAL",
          },
        ];
      } else {
        clone.effects = [];
      }

      layers.push(clone);
    }

    // Top Face Layer with Pillowy Bevel (Dual Inner Shadows)
    node.x = baseX;
    node.y = baseY;
    node.name = `${node.characters.slice(0, 15)} (3D Face)`;
    node.fills = [{ type: "SOLID", color: frontRgb }];

    if (hasRim && rimWidth > 0) {
      node.strokes = [{ type: "SOLID", color: hexToRgb(rimColor) }];
      node.strokeWeight = Math.max(1, Math.round(rimWidth));
      node.strokeAlign = "CENTER";
    } else {
      node.strokes = [];
    }

    // Apply dual inner shadow for realistic pillowy bevel & specular highlight
    node.effects = [
      {
        type: "INNER_SHADOW",
        color: { ...highlightRgb, a: Math.min(1, bevelIntensity * 0.85) },
        offset: { x: -Math.round(cos * 1.5), y: -Math.round(sin * 1.5) },
        radius: 1,
        spread: 0,
        visible: true,
        blendMode: "NORMAL",
      },
      {
        type: "INNER_SHADOW",
        color: { ...bevelShadowRgb, a: Math.min(1, bevelIntensity * 0.75) },
        offset: { x: Math.round(cos * 1.5), y: Math.round(sin * 1.5) },
        radius: 2,
        spread: 0,
        visible: true,
        blendMode: "NORMAL",
      },
    ];

    const group = figma.group([...layers, node], parent, index);
    group.name = `PixTypo 3D — ${node.characters.slice(0, 15)}`;
    group.setPluginData("pixtypo_managed", "true");
    node.setPluginData("pixtypo_managed", "true");

    // Keep active selection on the text node so user can continue editing seamlessly
    figma.currentPage.selection = [node];
    return group;
  }

  // ─── Neon Effect ───
  if (effectId === "neon") {
    const intensity = Number(values.intensity ?? 85) / 100;
    const glowSpread = Number(values.glowSpread ?? 25);
    const neonColor = String(values.neonColor ?? "#EC4899");
    const coreColor = String(values.coreColor ?? "#FDF2F8");
    const shadowBlur = Number(values.shadowBlur ?? 40);

    const neonRgb = hexToRgb(neonColor);
    const coreRgb = hexToRgb(coreColor);

    node.fills = [{ type: "SOLID", color: coreRgb }];
    node.strokes = [];
    node.effects = [
      {
        type: "DROP_SHADOW",
        color: { ...neonRgb, a: intensity },
        offset: { x: 0, y: 0 },
        radius: 4,
        spread: 1,
        visible: true,
        blendMode: "NORMAL",
      },
      {
        type: "DROP_SHADOW",
        color: { ...neonRgb, a: intensity * 0.8 },
        offset: { x: 0, y: 0 },
        radius: Math.round(glowSpread * 0.6),
        spread: 2,
        visible: true,
        blendMode: "NORMAL",
      },
      {
        type: "DROP_SHADOW",
        color: { ...neonRgb, a: intensity * 0.5 },
        offset: { x: 0, y: 0 },
        radius: shadowBlur,
        spread: 4,
        visible: true,
        blendMode: "NORMAL",
      },
    ];
    figma.currentPage.selection = [node];
    return node;
  }

  // ─── Sticker Effect ───
  if (effectId === "sticker") {
    const borderWidth = Number(values.borderWidth ?? 6);
    const borderColor = String(values.borderColor ?? "#FFFFFF");
    const textColor = String(values.textColor ?? "#F59E0B");
    const cutlineColor = String(values.cutlineColor ?? "#0F172A");
    const cutlineWidth = Number(values.cutlineWidth ?? 2);
    const shadowOffset = Number(values.shadowOffset ?? 6);

    const borderRgb = hexToRgb(borderColor);
    const textRgb = hexToRgb(textColor);
    const cutlineRgb = hexToRgb(cutlineColor);

    // Back vinyl backing layer
    const backNode = node.clone();
    backNode.name = "Sticker Vinyl Base";
    backNode.x = baseX;
    backNode.y = baseY;
    backNode.fills = [{ type: "SOLID", color: borderRgb }];
    backNode.strokes = [{ type: "SOLID", color: cutlineRgb }];
    backNode.strokeWeight = cutlineWidth + borderWidth * 2;
    backNode.strokeAlign = "CENTER";
    backNode.effects = [
      {
        type: "DROP_SHADOW",
        color: { r: 0.05, g: 0.1, b: 0.2, a: 0.35 },
        offset: { x: 0, y: shadowOffset },
        radius: Math.round(shadowOffset * 1.5),
        spread: 0,
        visible: true,
        blendMode: "NORMAL",
      },
    ];

    // Front text
    node.fills = [{ type: "SOLID", color: textRgb }];
    node.strokes = [{ type: "SOLID", color: borderRgb }];
    node.strokeWeight = borderWidth;
    node.strokeAlign = "CENTER";
    node.effects = [];

    const group = figma.group([backNode, node], parent, index);
    group.name = `PixTypo Sticker — ${node.characters.slice(0, 15)}`;
    group.setPluginData("pixtypo_managed", "true");
    node.setPluginData("pixtypo_managed", "true");

    figma.currentPage.selection = [node];
    return group;
  }

  // ─── Retro Effect ───
  if (effectId === "retro") {
    const depth = Number(values.depth ?? 12);
    const angle = Number(values.angle ?? 135);
    const frontColor = String(values.frontColor ?? values.faceColor ?? "#FEF3C7");
    const layer1 = String(values.layer1Color ?? "#F59E0B");
    const layer2 = String(values.layer2Color ?? "#DC2626");
    const layer3 = String(values.layer3Color ?? "#1E3A8A");

    const rad = (angle * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);

    const colors = [hexToRgb(layer3), hexToRgb(layer2), hexToRgb(layer1)];
    const offsets = [depth, depth * 0.66, depth * 0.33];
    const layers: TextNode[] = [];

    // 3 stepped ribbon layers
    colors.forEach((rgb, idx) => {
      const clone = node.clone();
      const off = offsets[idx];
      clone.name = `Retro Ribbon ${3 - idx}`;
      clone.x = baseX + cos * off;
      clone.y = baseY + sin * off;
      clone.fills = [{ type: "SOLID", color: rgb }];
      clone.strokes = [];
      clone.effects =
        idx === 0
          ? [
              {
                type: "DROP_SHADOW",
                color: { r: 0.05, g: 0.1, b: 0.2, a: 0.4 },
                offset: { x: Math.round(cos * 4), y: Math.round(sin * 4) },
                radius: 8,
                spread: 0,
                visible: true,
                blendMode: "NORMAL",
              },
            ]
          : [];
      layers.push(clone);
    });

    // Front face
    node.fills = [{ type: "SOLID", color: hexToRgb(frontColor) }];
    node.strokes = [];
    node.effects = [];

    const group = figma.group([...layers, node], parent, index);
    group.name = `PixTypo Retro — ${node.characters.slice(0, 15)}`;
    group.setPluginData("pixtypo_managed", "true");
    node.setPluginData("pixtypo_managed", "true");

    figma.currentPage.selection = [node];
    return group;
  }

  return node;
}
