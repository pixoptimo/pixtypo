import React from "react";
import { TextSelectionInfo } from "../../shared/types/selection";
import { AlertCircle } from "lucide-react";

interface SelectedTextCardProps {
  selection: TextSelectionInfo;
}

export const SelectedTextCard: React.FC<SelectedTextCardProps> = ({ selection }) => {
  if (!selection.hasSelection || !selection.isValidText) {
    return (
      <div className="selected-text-card empty-state">
        <div className="empty-icon-wrap">
          <AlertCircle size={20} className="empty-icon" />
        </div>
        <div className="empty-content">
          <div className="empty-title">Select a text layer</div>
          <div className="empty-subtitle">
            Choose any text layer in your Figma canvas to start applying typography effects.
          </div>
        </div>

        <style>{`
          .selected-text-card.empty-state {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px 14px;
            background: var(--bg-card);
            border: 1px dashed var(--border-light);
            border-radius: var(--radius-lg);
            margin: 12px 16px 0 16px;
          }

          .empty-icon-wrap {
            width: 36px;
            height: 36px;
            border-radius: var(--radius-md);
            background: var(--bg-surface-subtle);
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
          }

          .empty-icon {
            color: #F59E0B;
          }

          .empty-title {
            font-size: 13px;
            font-weight: 600;
            color: var(--text-main);
          }

          .empty-subtitle {
            font-size: 11px;
            color: var(--text-muted);
            margin-top: 2px;
            line-height: 1.3;
          }
        `}</style>
      </div>
    );
  }

  // Derive preview glyphs (e.g., first 2 chars or "Ag")
  const glyph = selection.lettermark || (selection.characters ? selection.characters.slice(0, 2) : "Ag");

  return (
    <div className="selected-text-card">
      <div className="lettermark-preview">
        <span className="glyph-text">{glyph}</span>
      </div>

      <div className="selection-meta">
        <span className="selection-label">Selected Text</span>
        <h2 className="selection-characters" title={selection.characters}>
          {selection.characters || "(Empty text layer)"}
        </h2>
        <div className="selection-font-info">
          <span>{selection.fontFamily || "Inter"}</span>
          <span className="dot-divider">·</span>
          <span>{selection.fontStyle || "Regular"}</span>
          <span className="dot-divider">·</span>
          <span>{selection.fontSize || 64} px</span>
        </div>
      </div>

      <style>{`
        .selected-text-card {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 12px 14px;
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          margin: 12px 16px 0 16px;
          box-shadow: var(--shadow-sm);
          transition: border-color 0.15s ease;
        }

        .lettermark-preview {
          width: 52px;
          height: 52px;
          background: var(--bg-surface-subtle);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .glyph-text {
          font-size: 26px;
          font-weight: 800;
          color: var(--text-main);
          letter-spacing: -0.04em;
        }

        .selection-meta {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
        }

        .selection-label {
          font-size: 11px;
          font-weight: 500;
          color: var(--text-muted);
          letter-spacing: 0.01em;
        }

        .selection-characters {
          font-size: 16px;
          font-weight: 700;
          color: var(--text-main);
          margin-top: 1px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          letter-spacing: -0.01em;
        }

        .selection-font-info {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 11px;
          color: var(--text-muted);
          margin-top: 3px;
        }

        .dot-divider {
          opacity: 0.5;
        }
      `}</style>
    </div>
  );
};
