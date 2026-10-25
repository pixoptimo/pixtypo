import React from "react";

interface SliderControlProps {
  id: string;
  label: string;
  description?: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  onChange: (value: number) => void;
}

export const SliderControl: React.FC<SliderControlProps> = ({
  id,
  label,
  description,
  value,
  min = 0,
  max = 100,
  step = 1,
  unit = "px",
  onChange,
}) => {
  const percentage = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));

  return (
    <div className="slider-control-row">
      <div className="slider-meta">
        <label htmlFor={id} className="slider-label">
          {label}
        </label>
        {description && <span className="slider-description">{description}</span>}
      </div>

      <div className="slider-track-wrap">
        <input
          id={id}
          type="range"
          className="modern-slider"
          min={min}
          max={max}
          step={step}
          value={value}
          style={{ "--slider-progress": `${percentage}%` } as React.CSSProperties}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        />
      </div>

      <div className="slider-value-pill">
        <input
          type="number"
          className="slider-number-input"
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(e) => {
            const val = parseFloat(e.target.value);
            if (!isNaN(val)) onChange(val);
          }}
        />
        <span className="slider-unit">{unit}</span>
      </div>

      <style>{`
        .slider-control-row {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 4px 0;
        }

        .slider-meta {
          width: 140px;
          flex-shrink: 0;
          display: flex;
          flex-direction: column;
        }

        .slider-label {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-main);
          letter-spacing: -0.01em;
        }

        .slider-description {
          font-size: 11px;
          color: var(--text-muted);
          margin-top: 1px;
          line-height: 1.2;
        }

        .slider-track-wrap {
          flex: 1;
          display: flex;
          align-items: center;
        }

        .slider-value-pill {
          width: 68px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          padding: 0 8px;
          background: var(--bg-surface-subtle);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          flex-shrink: 0;
          gap: 3px;
          transition: border-color 0.15s ease;
        }

        .slider-value-pill:focus-within {
          border-color: var(--border-focus);
        }

        .slider-number-input {
          width: 34px;
          border: none;
          background: transparent;
          font-size: 13px;
          font-weight: 600;
          color: var(--text-main);
          text-align: right;
          -moz-appearance: textfield;
        }

        .slider-number-input::-webkit-outer-spin-button,
        .slider-number-input::-webkit-inner-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }

        .slider-unit {
          font-size: 11px;
          color: var(--text-muted);
          font-weight: 500;
          user-select: none;
        }
      `}</style>
    </div>
  );
};
