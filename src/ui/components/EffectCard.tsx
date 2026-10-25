import React from "react";
import { TypographyEffect } from "../../shared/types/effect";
import { getSharedEffectStyle } from "../../shared/utils/effectStyling";

interface EffectCardProps {
  effect: TypographyEffect;
  lettermark?: string;
  onClick: () => void;
  isApplied?: boolean;
}

export const EffectCard: React.FC<EffectCardProps> = ({
  effect,
  lettermark = "Hello",
  onClick,
  isApplied = false,
}) => {
  return (
    <div
      className={`v1-effect-card ${isApplied ? "is-applied-card" : ""}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
    >
      {/* Top Header Row: Index & Category Pill */}
      <div className="card-top-row">
        <div className="card-index-wrap">
          <span className="card-index-pill">{effect.index}</span>
          <h3 className="card-name" title={effect.name}>
            {effect.name} {effect.starred ? <span className="star-badge">⭐</span> : null}
          </h3>
        </div>
        <span className={`card-status-badge ${isApplied ? "badge-applied" : "badge-cat"}`}>
          {isApplied ? "Applied ✓" : effect.category}
        </span>
      </div>

      {/* Visual Effect Canvas (Styled to match the reference look) */}
      <div className={`card-preview-stage stage-${effect.id}`}>
        {renderEffectThumbnail(effect, lettermark)}
      </div>

      {/* Meta details & Specs */}
      <div className="card-details">
        <p className="card-tagline" title={effect.tagline}>
          {effect.tagline}
        </p>

        {/* Micro Specs summary */}
        <div className="card-specs-line">
          <span className="spec-item font-spec">
            {effect.weight || 700} · {effect.letterSpacing ?? -1}% track
          </span>
          {effect.difficulty && (
            <span className={`difficulty-tag diff-${effect.difficulty.toLowerCase()}`}>
              {effect.difficulty}
            </span>
          )}
        </div>

        {/* 1-Click Action Button */}
        <button
          className={`card-apply-btn ${isApplied ? "applied" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
          type="button"
        >
          {isApplied ? "Applied ✓" : "Apply Style"}
        </button>
      </div>

      <style>{`
        .v1-effect-card {
          display: flex;
          flex-direction: column;
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: var(--shadow-sm);
          min-width: 0;
          box-sizing: border-box;
          overflow: hidden;
          padding: 10px;
        }

        .v1-effect-card:hover {
          transform: translateY(-2px);
          border-color: var(--brand-primary);
          box-shadow: var(--shadow-card-hover);
        }

        .v1-effect-card.is-applied-card {
          border-color: var(--brand-primary);
          box-shadow: 0 0 0 1.5px var(--brand-primary), var(--shadow-md);
        }

        .card-top-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 4px;
          margin-bottom: 8px;
        }

        .card-index-wrap {
          display: flex;
          align-items: center;
          gap: 5px;
          min-width: 0;
          flex: 1;
        }

        .card-index-pill {
          font-size: 10px;
          font-weight: 800;
          color: var(--text-muted);
          background: var(--bg-surface-subtle);
          padding: 1px 5px;
          border-radius: var(--radius-sm);
          font-family: monospace;
          flex-shrink: 0;
        }

        .card-name {
          font-size: 12px;
          font-weight: 700;
          color: var(--text-main);
          letter-spacing: -0.01em;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .star-badge {
          font-size: 10px;
        }

        .card-status-badge {
          display: inline-flex;
          align-items: center;
          padding: 1px 6px;
          border-radius: var(--radius-full);
          font-size: 9.5px;
          font-weight: 600;
          text-transform: capitalize;
          flex-shrink: 0;
        }

        .badge-cat {
          background: var(--bg-surface-subtle);
          color: var(--text-muted);
          border: 1px solid var(--border-light);
        }

        .badge-applied {
          background: #DCFCE7;
          color: #15803D;
        }

        [data-theme="dark"] .badge-applied {
          background: rgba(34, 197, 94, 0.2);
          color: #4ADE80;
        }

        /* Preview Stage Canvas */
        .card-preview-stage {
          width: 100%;
          height: 72px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          position: relative;
          box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.2);
        }

        /* Specific background atmospheres matching the prompt reference image */
        .stage-candy-pop {
          background: radial-gradient(circle at 50% 40%, #201738 0%, #0F0A1F 100%);
        }
        .stage-jelly {
          background: radial-gradient(circle at 50% 40%, #0E1F42 0%, #070D1E 100%);
        }
        .stage-puffy {
          background: radial-gradient(circle at 50% 40%, #2D1129 0%, #150613 100%);
        }
        .stage-sticker {
          background: radial-gradient(circle at 50% 40%, #27272A 0%, #121215 100%);
        }
        .stage-soft-glass {
          background: radial-gradient(circle at 50% 40%, #152445 0%, #0A1124 100%);
        }
        .stage-neon-glow {
          background: #030712;
        }
        .stage-chrome {
          background: radial-gradient(circle at 50% 40%, #1E2333 0%, #090B10 100%);
        }
        .stage-holographic {
          background: radial-gradient(circle at 50% 40%, #22123D 0%, #0D0717 100%);
        }
        .stage-emboss {
          background: #D1D5DB;
        }
        .stage-paper-print {
          background: #EAE4D7;
        }
        .stage-glitch {
          background: #080A12;
        }
        .stage-liquid-melt {
          background: radial-gradient(circle at 50% 40%, #241142 0%, #0E051C 100%);
        }

        .thumb-glyph {
          font-family: inherit;
          font-size: 29px;
          line-height: 1;
          letter-spacing: -0.02em;
          position: relative;
          user-select: none;
          max-width: 95%;
          text-align: center;
          white-space: nowrap;
          overflow: visible;
        }

        .card-details {
          margin-top: 8px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .card-tagline {
          font-size: 11px;
          color: var(--text-muted);
          line-height: 1.3;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .card-specs-line {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 10px;
          color: var(--text-muted);
          margin-top: 2px;
        }

        .spec-item {
          font-weight: 500;
        }

        .difficulty-tag {
          font-size: 9px;
          font-weight: 700;
          padding: 1px 5px;
          border-radius: var(--radius-sm);
        }

        .diff-easy {
          color: #10B981;
          background: rgba(16, 185, 129, 0.12);
        }

        .diff-medium {
          color: #F59E0B;
          background: rgba(245, 158, 11, 0.12);
        }

        .diff-advanced {
          color: #8B5CF6;
          background: rgba(139, 92, 246, 0.12);
        }

        .card-apply-btn {
          margin-top: 6px;
          width: 100%;
          padding: 6px 10px;
          border-radius: var(--radius-md);
          font-size: 11.5px;
          font-weight: 700;
          border: 1px solid var(--border-light);
          background: var(--bg-surface-subtle);
          color: var(--brand-primary);
          cursor: pointer;
          transition: all 0.15s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .card-apply-btn:hover {
          background: var(--brand-primary);
          color: #FFFFFF;
          border-color: var(--brand-primary);
        }

        .card-apply-btn.applied {
          background: #DCFCE7;
          color: #15803D;
          border-color: #86EFAC;
        }

        [data-theme="dark"] .card-apply-btn.applied {
          background: rgba(34, 197, 94, 0.2);
          color: #4ADE80;
          border-color: rgba(34, 197, 94, 0.3);
        }
      `}</style>
    </div>
  );
};

function renderEffectThumbnail(effect: TypographyEffect, glyph: string) {
  const sampleText = glyph && glyph.length > 0 && glyph.length <= 6 ? glyph : "Hello";
  const computed = getSharedEffectStyle(effect.id, {}, 0.75);

  const styleObj: React.CSSProperties = {
    fontWeight: effect.weight || 800,
    letterSpacing: `${(effect.letterSpacing ?? -1) * 0.015}em`,
    color: computed.color,
    WebkitTextStroke: computed.WebkitTextStroke || "none",
    paintOrder: (computed.paintOrder as any) || "normal",
    textShadow: computed.textShadow || "none",
    filter: computed.filter || "none",
    backdropFilter: computed.backdropFilter || "none",
  };

  if (computed.backgroundColor) {
    styleObj.backgroundImage = computed.backgroundColor;
    styleObj.WebkitBackgroundClip = "text";
    (styleObj as any).WebkitTextFillColor = "transparent";
  }

  return (
    <span className="thumb-glyph" style={styleObj}>
      {sampleText}
    </span>
  );
}
