import React, { useState, useMemo } from "react";
import { ArrowLeft, RotateCcw, Crown, X, Check, Sliders, Palette, Moon } from "lucide-react";
import { TypographyEffect, EffectValues, EffectParameter } from "../../shared/types/effect";
import { TextSelectionInfo } from "../../shared/types/selection";
import { SliderControl } from "../components/SliderControl";
import { ColorControl } from "../components/ColorControl";
import { EffectPreviewCanvas } from "../preview/EffectPreviewCanvas";
import { getDefaultEffectValues } from "../../core/effects/registry";

interface EditorScreenProps {
  effect: TypographyEffect;
  selection: TextSelectionInfo;
  onBack: () => void;
  onApply: (effectId: string, values: EffectValues) => void;
  onClosePlugin?: () => void;
}

export const EditorScreen: React.FC<EditorScreenProps> = ({
  effect,
  selection,
  onBack,
  onApply,
  onClosePlugin,
}) => {
  // Initialize state with default effect values
  const [values, setValues] = useState<EffectValues>(() =>
    getDefaultEffectValues(effect)
  );

  const [isApplying, setIsApplying] = useState(false);
  const [applySuccess, setApplySuccess] = useState(false);

  // Group parameters by tab
  const tabs = useMemo(() => {
    const list: { id: "style" | "color" | "shadow"; label: string; icon: React.ReactNode }[] = [];
    const hasStyle = effect.parameters.some((p) => (p.tab || "style") === "style");
    const hasColor = effect.parameters.some((p) => p.tab === "color");
    const hasShadow = effect.parameters.some((p) => p.tab === "shadow");

    if (hasStyle) {
      list.push({
        id: "style",
        label: effect.id === "neon" ? "Glow" : effect.id === "outline" ? "Stroke" : "Style",
        icon: <Sliders size={13} />,
      });
    }
    if (hasColor) {
      list.push({
        id: "color",
        label: "Colors",
        icon: <Palette size={13} />,
      });
    }
    if (hasShadow) {
      list.push({
        id: "shadow",
        label: "Shadow",
        icon: <Moon size={13} />,
      });
    }
    return list;
  }, [effect]);

  const [activeTab, setActiveTab] = useState<"style" | "color" | "shadow">("style");

  // Filter parameters for current tab
  const currentTabParams = useMemo(() => {
    return effect.parameters.filter((p) => (p.tab || "style") === activeTab);
  }, [effect, activeTab]);

  const isPro = effect.tier === "pro";

  const handleParamChange = (paramId: string, value: number | string | boolean) => {
    setValues((prev) => ({
      ...prev,
      [paramId]: value,
    }));
  };

  const handleReset = () => {
    setValues(getDefaultEffectValues(effect));
  };

  const handleApplyClick = async () => {
    setIsApplying(true);
    try {
      await onApply(effect.id, values);
      setApplySuccess(true);
      setTimeout(() => setApplySuccess(false), 2000);
    } finally {
      setIsApplying(false);
    }
  };

  return (
    <div className="editor-screen-compact">
      {/* 1. Window Top Bar */}
      <div className="editor-window-bar">
        <div className="brand-badge">
          <div className="logo-icon">T</div>
          <span className="window-title">PixTypo</span>
        </div>
        <button
          className="window-close-btn"
          onClick={onClosePlugin}
          aria-label="Close Plugin"
          title="Close"
        >
          <X size={15} />
        </button>
      </div>

      {/* 2. Compact Nav Header */}
      <div className="editor-header-nav">
        <button
          className="back-btn"
          onClick={onBack}
          aria-label="Back to effects"
          title="Back to effects"
        >
          <ArrowLeft size={15} />
        </button>

        <div className={`effect-badge-avatar effect-avatar-${effect.id}`}>
          <span className="avatar-glyph">{selection.lettermark || "Ag"}</span>
        </div>

        <div className="editor-title-wrap">
          <h2 className="editor-effect-title">{effect.name}</h2>
          <p className="editor-effect-tagline">{effect.tagline}</p>
        </div>

        <span className={`editor-tier-badge ${isPro ? "badge-pro" : "badge-free"}`}>
          {isPro && <Crown size={10} className="badge-crown" />}
          {isPro ? "Pro" : "Free"}
        </span>
      </div>

      {/* 3. Non-Scrolling Body: Preview + Segmented Tabs + Active Controls */}
      <div className="editor-fixed-body">
        {/* Pinned Hero Preview */}
        <div className="preview-container-compact">
          <EffectPreviewCanvas
            effect={effect}
            values={values}
            text={selection.characters || "Hello World"}
          />
        </div>

        {/* Segmented Controls Card */}
        <div className="customize-card-compact">
          {/* Segmented Tabs Bar */}
          <div className="segmented-tabs-row">
            <div className="segmented-tabs-pill">
              {tabs.map((tab) => {
                const isActive = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    className={`tab-segment-btn ${isActive ? "active" : ""}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <button className="inline-reset-btn" onClick={handleReset} title="Reset values">
              <RotateCcw size={12} />
              <span>Reset</span>
            </button>
          </div>

          {/* Active Tab Controls - Fits without scrolling */}
          <div className="tab-controls-pane">
            {currentTabParams.map((param) => {
              if (param.type === "slider") {
                return (
                  <SliderControl
                    key={param.id}
                    id={param.id}
                    label={param.label}
                    description={param.description}
                    value={Number(values[param.id] ?? param.defaultValue)}
                    min={param.min}
                    max={param.max}
                    step={param.step}
                    unit={param.unit}
                    onChange={(val) => handleParamChange(param.id, val)}
                  />
                );
              }

              if (param.type === "color") {
                return (
                  <ColorControl
                    key={param.id}
                    id={param.id}
                    label={param.label}
                    description={param.description}
                    value={String(values[param.id] ?? param.defaultValue)}
                    onChange={(val) => handleParamChange(param.id, val)}
                  />
                );
              }

              return null;
            })}
          </div>
        </div>
      </div>

      {/* 4. Bottom Sticky Action Bar */}
      <div className="editor-action-bar">
        <button className="action-reset-btn" onClick={handleReset} title="Reset to defaults">
          <RotateCcw size={14} />
          <span>Reset</span>
        </button>

        <button
          className={`action-apply-btn ${applySuccess ? "success" : ""}`}
          onClick={handleApplyClick}
          disabled={isApplying}
        >
          {applySuccess ? (
            <>
              <Check size={16} />
              <span>Applied to Text!</span>
            </>
          ) : isApplying ? (
            <span>Applying...</span>
          ) : (
            <span>Apply to Text</span>
          )}
        </button>
      </div>

      <style>{`
        .editor-screen-compact {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          background: var(--bg-app);
          overflow: hidden;
        }

        .editor-window-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 8px 16px 6px 16px;
          border-bottom: 1px solid var(--border-subtle);
          flex-shrink: 0;
        }

        .brand-badge {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .logo-icon {
          width: 20px;
          height: 20px;
          background: #6366F1;
          color: #FFFFFF;
          border-radius: 5px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 12px;
          box-shadow: 0 2px 4px rgba(99, 102, 241, 0.3);
        }

        .window-title {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-main);
          letter-spacing: -0.01em;
        }

        .window-close-btn {
          width: 24px;
          height: 24px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-muted);
          transition: all 0.15s ease;
        }

        .window-close-btn:hover {
          background: var(--bg-surface-subtle);
          color: var(--text-main);
        }

        .editor-header-nav {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 16px;
          border-bottom: 1px solid var(--border-light);
          background: var(--bg-card);
          flex-shrink: 0;
        }

        .back-btn {
          width: 28px;
          height: 28px;
          border-radius: var(--radius-sm);
          background: var(--bg-surface-subtle);
          border: 1px solid var(--border-light);
          color: var(--text-main);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .back-btn:hover {
          background: var(--bg-surface-hover);
          transform: translateX(-1px);
        }

        .effect-badge-avatar {
          width: 30px;
          height: 30px;
          border-radius: var(--radius-sm);
          background: var(--bg-surface-subtle);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          font-weight: 900;
          font-size: 15px;
        }

        .effect-avatar-3d .avatar-glyph {
          color: #3B82F6;
          text-shadow: 1px 1px 0 #1D4ED8;
        }

        .effect-avatar-shadow .avatar-glyph {
          color: #FFFFFF;
          text-shadow: 1px 2px 4px rgba(15, 23, 42, 0.6);
        }

        .effect-avatar-outline .avatar-glyph {
          color: #FFFFFF;
          -webkit-text-stroke: 1px #0F172A;
        }

        .effect-avatar-neon .avatar-glyph {
          color: #FDF2F8;
          text-shadow: 0 0 6px #EC4899;
        }

        .effect-avatar-sticker .avatar-glyph {
          color: #F59E0B;
          text-shadow: -1px -1px 0 #FFF, 1px 1px 0 #000;
        }

        .effect-avatar-retro .avatar-glyph {
          color: #FEF3C7;
          text-shadow: 1px 1px 0 #F59E0B, 2px 2px 0 #DC2626;
        }

        .editor-title-wrap {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
        }

        .editor-effect-title {
          font-size: 14px;
          font-weight: 750;
          color: var(--text-main);
          letter-spacing: -0.01em;
          line-height: 1.1;
        }

        .editor-effect-tagline {
          font-size: 11px;
          color: var(--text-muted);
          margin-top: 1px;
        }

        .editor-tier-badge {
          display: inline-flex;
          align-items: center;
          gap: 3px;
          padding: 2px 7px;
          border-radius: var(--radius-full);
          font-size: 10px;
          font-weight: 700;
        }

        /* Non-scrolling layout body */
        .editor-fixed-body {
          flex: 1;
          display: flex;
          flex-direction: column;
          padding: 10px 14px;
          gap: 10px;
          overflow: hidden;
        }

        .preview-container-compact {
          flex-shrink: 0;
        }

        .customize-card-compact {
          flex: 1;
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          padding: 10px 14px;
          box-shadow: var(--shadow-sm);
          display: flex;
          flex-direction: column;
          min-height: 0;
        }

        /* Segmented Tabs Control */
        .segmented-tabs-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 8px;
          border-bottom: 1px solid var(--border-subtle);
          margin-bottom: 4px;
          flex-shrink: 0;
        }

        .segmented-tabs-pill {
          display: flex;
          align-items: center;
          background: var(--bg-surface-subtle);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-md);
          padding: 2px;
          gap: 2px;
        }

        .tab-segment-btn {
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 5px 12px;
          border-radius: var(--radius-sm);
          font-size: 12px;
          font-weight: 600;
          color: var(--text-secondary);
          background: transparent;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .tab-segment-btn:hover {
          color: var(--text-main);
        }

        .tab-segment-btn.active {
          background: var(--bg-card);
          color: var(--brand-primary);
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
        }

        .inline-reset-btn {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 4px 8px;
          border-radius: var(--radius-sm);
          font-size: 11px;
          font-weight: 600;
          color: var(--text-secondary);
          background: var(--bg-surface-subtle);
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .inline-reset-btn:hover {
          background: var(--bg-surface-hover);
          color: var(--text-main);
        }

        /* Tab controls pane - perfectly fits on screen */
        .tab-controls-pane {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 2px;
          overflow-y: auto;
          scrollbar-width: none;
        }

        .tab-controls-pane::-webkit-scrollbar {
          display: none;
        }

        /* Bottom Sticky Action Bar */
        .editor-action-bar {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 14px;
          background: var(--bg-card);
          border-top: 1px solid var(--border-light);
          box-shadow: 0 -4px 12px rgba(0, 0, 0, 0.03);
          flex-shrink: 0;
        }

        .action-reset-btn {
          height: 40px;
          padding: 0 16px;
          border-radius: var(--radius-md);
          background: var(--bg-surface-subtle);
          border: 1px solid var(--border-light);
          color: var(--text-main);
          font-size: 13px;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .action-reset-btn:hover {
          background: var(--bg-surface-hover);
          border-color: var(--text-muted);
        }

        .action-apply-btn {
          flex: 1;
          height: 40px;
          border-radius: var(--radius-md);
          background: var(--brand-primary);
          color: #FFFFFF;
          font-size: 13px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(99, 102, 241, 0.35);
          transition: all 0.15s ease;
        }

        .action-apply-btn:hover:not(:disabled) {
          background: var(--brand-primary-hover);
          transform: translateY(-1px);
          box-shadow: 0 6px 16px rgba(99, 102, 241, 0.45);
        }

        .action-apply-btn:active:not(:disabled) {
          transform: translateY(0);
        }

        .action-apply-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .action-apply-btn.success {
          background: #16A34A;
          box-shadow: 0 4px 12px rgba(22, 163, 74, 0.35);
        }
      `}</style>
    </div>
  );
};
