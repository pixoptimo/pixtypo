import { TextSelectionInfo } from "../../shared/types/selection";

export function readCurrentSelection(): TextSelectionInfo {
  const selection = figma.currentPage.selection;

  if (selection.length === 0) {
    return {
      hasSelection: false,
      isValidText: false,
      characters: "",
      fontFamily: "",
      fontStyle: "",
      fontSize: 0,
      lettermark: "Ag",
    };
  }

  let node = selection[0];

  // If user selected a group, find the primary text node inside
  if (node.type === "GROUP") {
    const textChild = (node as GroupNode).children.find((c) => c.type === "TEXT") as TextNode | undefined;
    if (textChild) {
      node = textChild;
    }
  }

  if (node.type !== "TEXT") {
    return {
      hasSelection: true,
      isValidText: false,
      nodeId: node.id,
      characters: "",
      fontFamily: "",
      fontStyle: "",
      fontSize: 0,
      lettermark: "Ag",
      error: "Please select a text layer.",
    };
  }

  // Node is a TextNode
  const textNode = node as TextNode;
  const characters = textNode.characters || "Hello World";
  const lettermark = characters.trim().slice(0, 2) || "Ag";

  let fontFamily = "Inter";
  let fontStyle = "Regular";
  let isMixedFont = false;

  if (textNode.fontName === figma.mixed) {
    isMixedFont = true;
    fontFamily = "Mixed";
    fontStyle = "Mixed";
  } else if (textNode.fontName) {
    fontFamily = textNode.fontName.family;
    fontStyle = textNode.fontName.style;
  }

  let fontSize = 48;
  if (textNode.fontSize !== figma.mixed) {
    fontSize = Math.round(Number(textNode.fontSize));
  }

  return {
    hasSelection: true,
    isValidText: true,
    nodeId: textNode.id,
    characters,
    fontFamily,
    fontStyle,
    fontSize,
    lettermark,
    isMixedFont,
  };
}
