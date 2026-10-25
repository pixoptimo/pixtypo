import React from "react";
import { TypographyEffect, EffectValues } from "../../shared/types/effect";
import { getSharedEffectStyle } from "../../shared/utils/effectStyling";

interface EffectPreviewCanvasProps {
  effect: TypographyEffect;
  values: EffectValues;
  text: string;
}

export const EffectPreviewCanvas: React.FC<EffectPreviewCanvasProps> = ({
  effect,
  values,
  text,
}) => {
  const displayText = text.trim() || "Hello World";

  // Use the single source of truth for styles (scale 1.0 for live preview)
  const computed = getSharedEffectStyle(effect.id, values, 1.0);

  const effectStyle: React.CSSProperties = {
    color: computed.color,
    WebkitTextStroke: computed.WebkitTextStroke || "none",
    paintOrder: (computed.paintOrder as any) || "normal",
    textShadow: computed.textShadow || "none",
    filter: computed.filter || "none",
  };

  return (
    <div className="preview-hero-container">
      <div className="preview-stage">
        {/* Ambient colorful backdrop mesh for Glassmorphism & Chrome reflections */}
        <div className="preview-ambient-backdrop">
          <div className="backdrop-blob blob-1" />
          <div className="backdrop-blob blob-2" />
          <div className="backdrop-blob blob-3" />
        </div>

        {/* Ambient floor reflection/surface */}
        <div className="preview-floor" />

        {/* Central styled text */}
        <div className="preview-text-wrapper">
          <span className="preview-rendered-text" style={effectStyle}>
            {displayText}
          </span>
        </div>
      </div>

      <style>{`
        .preview-hero-container {
          width: 100%;
          height: 132px;
          background: linear-gradient(135deg, #0F172A 0%, #1E293B 100%);
          border-radius: var(--radius-lg);
          border: 1px solid var(--border-light);
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.2);
        }

        .preview-ambient-backdrop {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
          z-index: 1;
        }

        .backdrop-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(28px);
          opacity: 0.55;
        }

        .blob-1 {
          width: 110px;
          height: 90px;
          background: #6366F1;
          top: -10px;
          left: 15%;
        }

        .blob-2 {
          width: 120px;
          height: 100px;
          background: #EC4899;
          bottom: -15px;
          right: 20%;
        }

        .blob-3 {
          width: 90px;
          height: 70px;
          background: #06B6D4;
          top: 25px;
          right: 40%;
        }

        [data-theme="light"] .preview-hero-container {
          background: linear-gradient(135deg, #F1F5F9 0%, #E2E8F0 100%);
        }

        [data-theme="light"] .backdrop-blob {
          opacity: 0.35;
        }

        .preview-stage {
          position: relative;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          perspective: 1000px;
        }

        .preview-floor {
          position: absolute;
          bottom: 12px;
          width: 75%;
          height: 18px;
          background: radial-gradient(ellipse at center, rgba(0, 0, 0, 0.12) 0%, rgba(0, 0, 0, 0) 70%);
          border-radius: 50%;
          pointer-events: none;
        }

        [data-theme="dark"] .preview-floor {
          background: radial-gradient(ellipse at center, rgba(0, 0, 0, 0.45) 0%, rgba(0, 0, 0, 0) 70%);
        }

        .preview-text-wrapper {
          position: relative;
          z-index: 2;
          padding: 10px 24px;
          text-align: center;
          max-width: 90%;
        }

        .preview-rendered-text {
          display: inline-block;
          font-family: inherit;
          font-size: 32px;
          font-weight: 850;
          line-height: 1.15;
          letter-spacing: -0.03em;
          white-space: nowrap;
          text-align: center;
          transform-style: preserve-3d;
          transition: all 0.1s ease-out;
        }
      `}</style>
    </div>
  );
};
