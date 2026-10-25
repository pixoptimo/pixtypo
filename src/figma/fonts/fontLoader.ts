export async function loadFontForNode(textNode: TextNode): Promise<boolean> {
  try {
    if (textNode.fontName === figma.mixed) {
      const len = textNode.characters.length;
      const loaded = new Set<string>();

      for (let i = 0; i < len; i++) {
        const font = textNode.getRangeFontName(i, i + 1) as FontName;
        const key = `${font.family}::${font.style}`;
        if (!loaded.has(key)) {
          await figma.loadFontAsync(font);
          loaded.add(key);
        }
      }
      return true;
    }

    if (textNode.fontName) {
      await figma.loadFontAsync(textNode.fontName as FontName);
      return true;
    }

    // Fallback default font
    await figma.loadFontAsync({ family: "Inter", style: "Regular" });
    return true;
  } catch (err) {
    console.error("[PixTypo] Font loading failed:", err);
    return false;
  }
}
