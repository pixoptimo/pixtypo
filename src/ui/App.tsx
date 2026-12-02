import React, { useState, useEffect, useRef, useCallback } from "react";
import { BrowserScreen } from "./screens/BrowserScreen";
import { EFFECTS_REGISTRY } from "../core/effects/registry";
import { TypographyEffect, EffectValues } from "../shared/types/effect";
import { TextSelectionInfo, DEFAULT_MOCK_SELECTION } from "../shared/types/selection";
import { UIMessage, PluginMessage } from "../shared/types/messages";

const EMPTY_SELECTION: TextSelectionInfo = {
  hasSelection: false,
  isValidText: false,
  characters: "",
  fontFamily: "",
  fontStyle: "",
  fontSize: 0,
  lettermark: "Ag",
};

function detectFigmaDarkTheme(): boolean {
  return typeof document !== "undefined" && document.documentElement.classList.contains("figma-dark");
}

export const App: React.FC = () => {
  const isStandalone = typeof window !== "undefined" && window.self === window.top;

  const [appliedEffectId, setAppliedEffectId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; isError?: boolean } | null>(null);
  const [selection, setSelection] = useState<TextSelectionInfo>(
    isStandalone ? DEFAULT_MOCK_SELECTION : EMPTY_SELECTION
  );
  const [theme, setTheme] = useState<"light" | "dark">(() =>
    !isStandalone && detectFigmaDarkTheme() ? "dark" : "light"
  );

  const toastTimerRef = useRef<number | null>(null);
  const pendingEffectRef = useRef<{ id: string; name: string } | null>(null);

  const showToast = useCallback((message: string, isError = false) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ message, isError });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 3200);
  }, []);

  // Sync theme token with DOM
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Follow Figma's live theme class changes when running inside Figma
  useEffect(() => {
    if (isStandalone || typeof MutationObserver === "undefined") return;

    const observer = new MutationObserver(() => {
      setTheme(detectFigmaDarkTheme() ? "dark" : "light");
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, [isStandalone]);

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
        case "APPLY_SUCCESS": {
          const confirmedId = pluginMessage.payload.effectId ?? pendingEffectRef.current?.id ?? null;
          const fallbackName = pendingEffectRef.current?.name ?? "style";
          pendingEffectRef.current = null;
          if (confirmedId) {
            setAppliedEffectId(confirmedId);
          }
          showToast(pluginMessage.payload.message || `Applied "${fallbackName}" to text!`);
          break;
        }
        case "APPLY_ERROR":
          pendingEffectRef.current = null;
          showToast(pluginMessage.payload.error || "Could not apply effect.", true);
          break;
      }
    };

    window.addEventListener("message", handleMessage);

    // Request initial selection from Figma
    sendToFigma({ type: "GET_SELECTION" });

    return () => {
      window.removeEventListener("message", handleMessage);
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [showToast]);

  const sendToFigma = (message: UIMessage) => {
    if (typeof parent !== "undefined" && parent !== window && parent.postMessage) {
      parent.postMessage({ pluginMessage: message }, "*");
    } else if (isStandalone) {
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
      return;
    }

    if (!isStandalone && !selection.isValidText) {
      showToast("Please select a text layer in Figma first.", true);
      return;
    }

    // Extract curated default values
    const defaultValues: EffectValues = {};
    for (const param of effect.parameters) {
      defaultValues[param.id] = param.defaultValue;
    }

    if (isStandalone) {
      setAppliedEffectId(effect.id);
      showToast(`Applied "${effect.name}" to text!`);
      return;
    }

    pendingEffectRef.current = { id: effect.id, name: effect.name };
    handleApplyEffect(effect.id, defaultValues);
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const handleClosePlugin = () => {
    sendToFigma({ type: "CLOSE_PLUGIN" });
  };

  return (
    <div className={`pixtypo-outer-viewport ${isStandalone ? "is-standalone" : ""}`}>
      <div className="pixtypo-app-root">
        <BrowserScreen
          effects={EFFECTS_REGISTRY}
          selection={selection}
          theme={theme}
          appliedEffectId={appliedEffectId}
          toast={toast}
          isStandalone={isStandalone}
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

        .pixtypo-outer-viewport:not(.is-standalone) .pixtypo-app-root {
          max-width: 100%;
          max-height: 100%;
          border-radius: 0;
          border: none;
          box-shadow: none;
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
