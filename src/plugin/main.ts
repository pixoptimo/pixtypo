import { readCurrentSelection } from "../figma/selection/selectionReader";
import { loadFontForNode } from "../figma/fonts/fontLoader";
import { applyNativeEffect } from "../renderers/native/nativeRenderer";
import { applyLayeredEffect } from "../renderers/layered/layeredRenderer";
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
    const { effectId, values, targetNodeId } = msg.payload;

    // Resolve target text node
    let targetNode: TextNode | null = null;
    if (targetNodeId) {
      const found = figma.getNodeById(targetNodeId);
      if (found && found.type === "TEXT") {
        targetNode = found as TextNode;
      }
    }

    if (!targetNode && figma.currentPage.selection.length > 0) {
      const sel = figma.currentPage.selection[0];
      if (sel.type === "TEXT") {
        targetNode = sel as TextNode;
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
      applyNativeEffect(targetNode, effectId, values);

      figma.notify(`Applied ${effectId.toUpperCase()} effect! ✨`);
      figma.ui.postMessage({
        type: "APPLY_SUCCESS",
        payload: { message: "Effect applied successfully!", nodeId: targetNode.id },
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
