import React, { useState, useEffect } from "react";
import { BrowserScreen } from "./screens/BrowserScreen";
import { EditorScreen } from "./screens/EditorScreen";
import { EFFECTS_REGISTRY } from "../core/effects/registry";
import { TypographyEffect, EffectValues } from "../shared/types/effect";
import { TextSelectionInfo, DEFAULT_MOCK_SELECTION } from "../shared/types/selection";
import { UIMessage, PluginMessage } from "../shared/types/messages";

export const App: React.FC = () => {
  const [selectedEffect, setSelectedEffect] = useState<TypographyEffect | null>(null);
  const [appliedEffectId, setAppliedEffectId] = useState<string | null>(null);
  const [notificationMsg, setNotificationMsg] = useState<string | null>(null);
  const [selection, setSelection] = useState<TextSelectionInfo>(DEFAULT_MOCK_SELECTION);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // Sync theme token with DOM
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Listen for Figma Plugin messages
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      const pluginMessage = event.data?.pluginMessage as PluginMessage;
      if (!pluginMessage) return;

      switch (pluginMessage.type) {
        case "SELECTION_CHANGED":
          setSelection(pluginMessage.payload);
          break;
        case "THEME_CHANGED":
          setTheme(pluginMessage.payload.theme);
          break;
        case "APPLY_SUCCESS":
          // Notified through toast
          break;
        case "APPLY_ERROR":
          alert(`Could not apply effect: ${pluginMessage.payload.error}`);
          break;
      }
    };

    window.addEventListener("message", handleMessage);

    // Request initial selection from Figma
    sendToFigma({ type: "GET_SELECTION" });

    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, []);

  const sendToFigma = (message: UIMessage) => {
    if (typeof parent !== "undefined" && parent.postMessage) {
      parent.postMessage({ pluginMessage: message }, "*");
    } else {
      console.log("[PixTypo Dev Mode] Sent to Figma:", message);
    }
  };

  const handleApplyEffect = (effectId: string, values: EffectValues) => {
    sendToFigma({
      type: "APPLY_EFFECT",
      payload: {
        effectId,
        values,
        targetNodeId: selection.nodeId,
      },
    });
  };

  // 1-Click Select & Apply for Free Version
  const handleSelectEffect = (effect: TypographyEffect) => {
    if (effect.tier === "pro") {
      // Pro effects show upgrade dialog
      setSelectedEffect(effect);
      return;
    }

    // Extract curated default values
    const defaultValues: EffectValues = {};
    for (const param of effect.parameters) {
      defaultValues[param.id] = param.defaultValue;
    }

    setSelectedEffect(effect);
    setAppliedEffectId(effect.id);
    setNotificationMsg(`Applied "${effect.name}" to text!`);

    // Auto-dismiss notification after 3.2s
    setTimeout(() => {
      setNotificationMsg((prev) => (prev?.includes(effect.name) ? null : prev));
    }, 3200);

    handleApplyEffect(effect.id, defaultValues);
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const handleClosePlugin = () => {
    sendToFigma({ type: "CLOSE_PLUGIN" });
  };

  const isStandalone = typeof window !== "undefined" && window.self === window.top;

  return (
    <div className={`pixtypo-outer-viewport ${isStandalone ? "is-standalone" : ""}`}>
      <div className="pixtypo-app-root">
        <BrowserScreen
          effects={EFFECTS_REGISTRY}
          selection={selection}
          theme={theme}
          appliedEffectId={appliedEffectId}
          notificationMsg={notificationMsg}
          onToggleTheme={handleToggleTheme}
          onSelectEffect={handleSelectEffect}
          onClosePlugin={handleClosePlugin}
        />
      </div>

      <style>{`
        .pixtypo-outer-viewport {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .pixtypo-outer-viewport.is-standalone {
          background: #E5E7EB;
          padding: 24px;
        }

        [data-theme="dark"] .pixtypo-outer-viewport.is-standalone {
          background: #030712;
        }

        .pixtypo-app-root {
          width: 100%;
          height: 100%;
          max-width: 440px;
          max-height: 720px;
          display: flex;
          flex-direction: column;
          background-color: var(--bg-app);
          overflow: hidden;
          border-radius: 16px;
          border: 1px solid var(--border-light);
          box-shadow: 0 20px 40px -15px rgba(0, 0, 0, 0.15);
        }

        @media (max-width: 480px) {
          .pixtypo-app-root {
            max-width: 100%;
            max-height: 100%;
            border-radius: 0;
            border: none;
          }
        }
      `}</style>
    </div>
  );
};
