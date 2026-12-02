import { TextSelectionInfo } from "./selection";
import { EffectValues } from "./effect";

export type UIMessage =
  | { type: "GET_SELECTION" }
  | {
      type: "APPLY_EFFECT";
      payload: {
        effectId: string;
        values: EffectValues;
        targetNodeId?: string;
      };
    }
  | { type: "CLOSE_PLUGIN" }
  | { type: "RESIZE_WINDOW"; payload: { width: number; height: number } }
  | { type: "NOTIFY"; payload: { message: string; isError?: boolean } };

export type PluginMessage =
  | { type: "SELECTION_CHANGED"; payload: TextSelectionInfo }
  | { type: "APPLY_SUCCESS"; payload: { message: string; nodeId?: string; effectId?: string } }
  | { type: "APPLY_ERROR"; payload: { error: string } }
  | { type: "THEME_CHANGED"; payload: { theme: "light" | "dark" } };
