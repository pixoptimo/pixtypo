import React, { useRef } from "react";
import { Pipette } from "lucide-react";

interface ColorControlProps {
  id: string;
  label: string;
  description?: string;
  value: string;
  onChange: (value: string) => void;
}

export const ColorControl: React.FC<ColorControlProps> = ({
  id,
  label,
  description,
  value,
  onChange,
}) => {
  const hiddenColorInputRef = useRef<HTMLInputElement>(null);

  const handlePickColor = async () => {
    // Try EyeDropper API if supported in browser
    if (window.EyeDropper) {
      try {
        const eyeDropper = new (window as any).EyeDropper();
        const result = await eyeDropper.open();
        if (result && result.sRGBHex) {
          onChange(result.sRGBHex.toUpperCase());
          return;
        }
      } catch (e) {
        // user cancelled or error, fallback to click
      }
    }
    hiddenColorInputRef.current?.click();
  };

  return (
    <div className="color-control-row">
      <div className="color-meta">
        <label htmlFor={id} className="color-label">
          {label}
        </label>
        {description && <span className="color-description">{description}</span>}
      </div>

      <div className="color-input-group">
        {/* Hidden native input */}
        <input
          ref={hiddenColorInputRef}
          type="color"
          id={id}
          value={value.startsWith("#") && value.length === 7 ? value : "#60A5FA"}
          onChange={(e) => onChange(e.target.value.toUpperCase())}
          className="hidden-native-color-picker"
        />

        {/* Color Swatch */}
        <div
          className="color-swatch-box"
          style={{ backgroundColor: value }}
          onClick={() => hiddenColorInputRef.current?.click()}
          title="Click to choose color"
        />

        {/* Hex Text Box */}
        <input
          type="text"
          className="color-hex-input"
          value={value}
          maxLength={9}
          onChange={(e) => onChange(e.target.value.toUpperCase())}
        />

        {/* Eyedropper Tool */}
        <button
          className="eyedropper-btn"
          onClick={handlePickColor}
          title="Pick color with eyedropper"
        >
          <Pipette size={14} />
        </button>
      </div>

      <style>{`
        .color-control-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 4px 0;
          gap: 12px;
        }

        .color-meta {
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .color-label {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-main);
          letter-spacing: -0.01em;
        }

        .color-description {
          font-size: 11px;
          color: var(--text-muted);
          margin-top: 1px;
          line-height: 1.2;
        }

        .color-input-group {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .hidden-native-color-picker {
          position: absolute;
          opacity: 0;
          pointer-events: none;
          width: 0;
          height: 0;
        }

        .color-swatch-box {
          width: 28px;
          height: 28px;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-light);
          cursor: pointer;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          transition: transform 0.1s ease;
        }

        .color-swatch-box:hover {
          transform: scale(1.08);
        }

        .color-hex-input {
          width: 90px;
          height: 32px;
          padding: 0 8px;
          background: var(--bg-surface-subtle);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          font-size: 12px;
          font-weight: 600;
          color: var(--text-main);
          font-family: monospace;
          text-align: center;
        }

        .color-hex-input:focus {
          border-color: var(--border-focus);
        }

        .eyedropper-btn {
          width: 32px;
          height: 32px;
          border-radius: var(--radius-sm);
          background: var(--bg-surface-subtle);
          border: 1px solid var(--border-light);
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .eyedropper-btn:hover {
          background: var(--bg-surface-hover);
          color: var(--text-main);
          border-color: var(--text-muted);
        }
      `}</style>
    </div>
  );
};
