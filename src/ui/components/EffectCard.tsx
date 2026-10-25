import React from "react";
import { TypographyEffect } from "../../shared/types/effect";
import { Crown } from "lucide-react";
import { getSharedEffectStyle } from "../../shared/utils/effectStyling";

interface EffectCardProps {
  effect: TypographyEffect;
  lettermark?: string;
  onClick: () => void;
  isApplied?: boolean;
}

export const EffectCard: React.FC<EffectCardProps> = ({
  effect,
  lettermark = "Ag",
  onClick,
  isApplied = false,
}) => {
  const isPro = effect.tier === "pro";

  return (
    <div
      className={`effect-card ${isPro ? "is-pro-card" : ""} ${isApplied ? "is-applied-card" : ""}`}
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
      {/* Visual Effect Thumbnail */}
      <div className={`effect-thumbnail effect-type-${effect.id}`}>
        {renderEffectThumbnail(effect, lettermark)}
      </div>

      {/* Meta details */}
      <div className="effect-card-info">
        <div className="effect-header-line">
          <div className="effect-name-wrap">
            <h3 className="effect-title">{effect.name}</h3>
          </div>
          <span className={`effect-badge ${isApplied ? "badge-applied" : isPro ? "badge-pro" : "badge-free"}`}>
            {isApplied ? "Applied ✓" : isPro ? <><Crown size={10} className="badge-crown" /> Pro</> : "Free"}
          </span>
        </div>
        <p className="effect-tagline">{effect.tagline}</p>
        
        {/* 1-Click Action */}
        <div className="card-apply-row">
          <button
            className={`card-apply-action-btn ${isApplied ? "applied" : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              onClick();
            }}
            type="button"
          >
            {isApplied ? "Applied ✓" : isPro ? "Unlock Pro" : "Apply"}
          </button>
        </div>
      </div>

      <style>{`
        .effect-card {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px;
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: var(--shadow-sm);
          min-width: 0;
          box-sizing: border-box;
          overflow: hidden;
        }

        .effect-card:hover {
          transform: translateY(-2px);
          border-color: var(--brand-primary);
          box-shadow: var(--shadow-card-hover);
        }

        .effect-card:active {
          transform: translateY(0);
        }

        .effect-thumbnail {
          width: 58px;
          height: 58px;
          border-radius: var(--radius-md);
          background: var(--bg-surface-subtle);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          overflow: hidden;
          position: relative;
        }

        .effect-card-info {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .effect-header-line {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 4px;
          min-width: 0;
        }

        .effect-name-wrap {
          flex: 1;
          min-width: 0;
          overflow: hidden;
        }

        .effect-title {
          font-size: 13px;
          font-weight: 700;
          color: var(--text-main);
          letter-spacing: -0.01em;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .effect-card.is-applied-card {
          border-color: var(--brand-primary);
          box-shadow: 0 0 0 1.5px var(--brand-primary), var(--shadow-md);
        }

        .effect-badge {
          display: inline-flex;
          align-items: center;
          gap: 3px;
          padding: 2px 7px;
          border-radius: var(--radius-full);
          font-size: 10px;
          font-weight: 700;
          text-transform: capitalize;
        }

        .badge-free {
          background: var(--badge-free-bg);
          color: var(--badge-free-text);
        }

        .badge-applied {
          background: #DCFCE7;
          color: #15803D;
        }

        [data-theme="dark"] .badge-applied {
          background: rgba(34, 197, 94, 0.2);
          color: #4ADE80;
        }

        .badge-pro {
          background: var(--badge-pro-bg);
          color: var(--badge-pro-text);
        }

        .badge-crown {
          color: #FCD34D;
        }

        .effect-tagline {
          font-size: 11px;
          color: var(--text-muted);
          margin-top: 3px;
          line-height: 1.3;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .card-apply-row {
          margin-top: 8px;
          display: flex;
        }

        .card-apply-action-btn {
          width: 100%;
          padding: 4px 8px;
          border-radius: var(--radius-sm);
          font-size: 11px;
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

        .card-apply-action-btn:hover {
          background: var(--brand-primary);
          color: #FFFFFF;
          border-color: var(--brand-primary);
        }

        .card-apply-action-btn.applied {
          background: #DCFCE7;
          color: #15803D;
          border-color: #86EFAC;
        }

        [data-theme="dark"] .card-apply-action-btn.applied {
          background: rgba(34, 197, 94, 0.2);
          color: #4ADE80;
          border-color: rgba(34, 197, 94, 0.3);
        }

        /* Thumbnail Art Styling */
        .thumb-glyph {
          font-family: inherit;
          font-size: 34px;
          font-weight: 900;
          line-height: 1;
          letter-spacing: -0.04em;
          position: relative;
          user-select: none;
        }

        /* 3D Thumbnail */
        .thumb-3d {
          color: #60A5FA;
          text-shadow:
            1px 1px 0 #3B82F6,
            2px 2px 0 #2563EB,
            3px 3px 0 #1D4ED8,
            4px 4px 0 #1E40AF,
            5px 5px 8px rgba(30, 64, 175, 0.45);
        }

        /* Shadow Thumbnail */
        .thumb-shadow {
          color: #FFFFFF;
          text-shadow:
            0 1px 2px rgba(0, 0, 0, 0.1),
            4px 8px 12px rgba(15, 23, 42, 0.7);
        }

        /* Outline Thumbnail */
        .thumb-outline {
          color: #FFFFFF;
          -webkit-text-stroke: 1.5px #0F172A;
          text-shadow: 0 0 0 #0F172A;
        }

        /* Neon Thumbnail */
        .thumb-neon {
          color: #FDF2F8;
          text-shadow:
            0 0 4px #F472B6,
            0 0 10px #EC4899,
            0 0 20px #DB2777,
            0 0 35px #BE185D;
        }

        /* Sticker Thumbnail */
        .thumb-sticker {
          color: #F59E0B;
          filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.3));
          text-shadow:
            -2px -2px 0 #FFFFFF,
             2px -2px 0 #FFFFFF,
            -2px  2px 0 #FFFFFF,
             2px  2px 0 #FFFFFF,
            -3px -3px 0 #0F172A,
             3px -3px 0 #0F172A,
            -3px  3px 0 #0F172A,
             3px  3px 0 #0F172A;
        }

        /* Retro Thumbnail */
        .thumb-retro {
          color: #FEF3C7;
          text-shadow:
            2px 2px 0 #F59E0B,
            4px 4px 0 #DC2626,
            6px 6px 0 #1E3A8A,
            8px 8px 10px rgba(30, 58, 138, 0.35);
        }
      `}</style>
    </div>
  );
};

function renderEffectThumbnail(effect: TypographyEffect, glyph: string) {
  // Extract default values for this effect
  const defaultValues: Record<string, any> = {};
  for (const param of effect.parameters) {
    defaultValues[param.id] = param.defaultValue;
  }

  // Use shared styling with scale 0.65 to fit 34px glyph in 68px box
  const computed = getSharedEffectStyle(effect.id, defaultValues, 0.65);

  return (
    <span
      className="thumb-glyph"
      style={{
        color: computed.color,
        WebkitTextStroke: computed.WebkitTextStroke || "none",
        paintOrder: (computed.paintOrder as any) || "normal",
        textShadow: computed.textShadow || "none",
        filter: computed.filter || "none",
      }}
    >
      {glyph}
    </span>
  );
}

