import { readCurrentSelection } from "../figma/selection/selectionReader";
import { loadFontForNode } from "../figma/fonts/fontLoader";
import { applyNativeEffect } from "../renderers/native/nativeRenderer";
import { getEffectById } from "../core/effects/registry";
import { UIMessage } from "../shared/types/messages";

// Launch Figma Plugin UI window
figma.showUI(__html__, {
  width: 440,
  height: 680,
  themeColors: true,
  title: "PixTypo",
});

// Broadcast selection to UI
function broadcastSelection() {
  const info = readCurrentSelection();
  figma.ui.postMessage({
    type: "SELECTION_CHANGED",
    payload: info,
  });
}

// Initial broadcast
broadcastSelection();

// Listen to selection changes on the Figma canvas
figma.on("selectionchange", () => {
  broadcastSelection();
});

// Handle incoming messages from React UI iframe
figma.ui.onmessage = async (msg: UIMessage) => {
  if (msg.type === "GET_SELECTION") {
    broadcastSelection();
    return;
  }

  if (msg.type === "CLOSE_PLUGIN") {
    figma.closePlugin();
    return;
  }

  if (msg.type === "RESIZE_WINDOW") {
    figma.ui.resize(msg.payload.width, msg.payload.height);
    return;
  }

  if (msg.type === "NOTIFY") {
    figma.notify(msg.payload.message, { error: msg.payload.isError });
    return;
  }

  if (msg.type === "APPLY_EFFECT") {
    const { effectId, targetNodeId } = msg.payload;

    // Resolve target text node
    let targetNode: TextNode | null = null;
    if (targetNodeId) {
      const found = await figma.getNodeByIdAsync(targetNodeId);
      if (found && found.type === "TEXT") {
        targetNode = found as TextNode;
      }
    }

    if (!targetNode && figma.currentPage.selection.length > 0) {
      const sel = figma.currentPage.selection[0];
      if (sel.type === "TEXT") {
        targetNode = sel as TextNode;
      } else if (sel.type === "GROUP") {
        const textChild = sel.children.find((c) => c.type === "TEXT") as TextNode | undefined;
        if (textChild) {
          targetNode = textChild;
        }
      }
    }

    if (!targetNode) {
      figma.notify("Please select a text layer to apply the effect.", { error: true });
      figma.ui.postMessage({
        type: "APPLY_ERROR",
        payload: { error: "No text layer selected." },
      });
      return;
    }

    if (targetNode.locked) {
      figma.notify("Selected text layer is locked.", { error: true });
      figma.ui.postMessage({
        type: "APPLY_ERROR",
        payload: { error: "Selected text layer is locked." },
      });
      return;
    }

    // Ensure font glyphs are loaded before modifying
    const fontReady = await loadFontForNode(targetNode);
    if (!fontReady) {
      figma.notify("Could not load text font glyphs.", { error: true });
      figma.ui.postMessage({
        type: "APPLY_ERROR",
        payload: { error: "Font loading failed." },
      });
      return;
    }

    try {
      applyNativeEffect(targetNode, effectId);

      const styleName = getEffectById(effectId)?.name ?? effectId;
      figma.notify(`Applied ${styleName}! ✨`);
      figma.ui.postMessage({
        type: "APPLY_SUCCESS",
        payload: { message: `Applied "${styleName}" to text!`, nodeId: targetNode.id, effectId },
      });

      broadcastSelection();
    } catch (err: any) {
      console.error("[PixTypo] Apply error:", err);
      figma.notify(`Error applying effect: ${err?.message || "Unknown error"}`, { error: true });
      figma.ui.postMessage({
        type: "APPLY_ERROR",
        payload: { error: err?.message || "Rendering failed." },
      });
    }
  }
};
