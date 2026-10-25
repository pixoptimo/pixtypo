import React from "react";
import { Sun, Moon, X } from "lucide-react";

interface HeaderProps {
  theme: "light" | "dark";
  onToggleTheme: () => void;
  onClosePlugin?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  theme,
  onToggleTheme,
  onClosePlugin,
}) => {
  return (
    <header className="plugin-header">
      {/* Top Window Bar */}
      <div className="window-bar">
        <div className="brand-badge">
          <div className="logo-icon">T</div>
          <span className="window-title">PixTypo</span>
        </div>
        <button
          className="window-close-btn"
          onClick={onClosePlugin}
          aria-label="Close Plugin"
          title="Close"
          type="button"
        >
          <X size={15} />
        </button>
      </div>

      {/* Hero Header Row */}
      <div className="hero-header-row">
        <div>
          <h1 className="brand-title">
            Pix<span className="brand-title-accent">Typo</span>
          </h1>
          <p className="brand-tagline">Beautiful Typography Effects for Figma</p>
        </div>

        <div className="header-actions">
          {/* Theme Toggle Pill */}
          <button
            className="theme-toggle-pill"
            onClick={onToggleTheme}
            title={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
            aria-label="Toggle Theme"
            type="button"
          >
            <span className={`theme-icon ${theme === "light" ? "active" : ""}`}>
              <Sun size={14} />
            </span>
            <span className={`theme-icon ${theme === "dark" ? "active" : ""}`}>
              <Moon size={14} />
            </span>
          </button>
        </div>
      </div>

      <style>{`
        .plugin-header {
          padding: 12px 16px 8px 16px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          border-bottom: 1px solid var(--border-subtle);
        }

        .window-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .brand-badge {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .logo-icon {
          width: 22px;
          height: 22px;
          background: #6366F1;
          color: #FFFFFF;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 13px;
          box-shadow: 0 2px 4px rgba(99, 102, 241, 0.3);
        }

        .window-title {
          font-size: 12px;
          font-weight: 700;
          color: var(--text-secondary);
          letter-spacing: -0.01em;
        }

        .window-close-btn {
          width: 24px;
          height: 24px;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-muted);
          background: transparent;
          cursor: pointer;
          transition: background 0.15s ease, color 0.15s ease;
        }

        .window-close-btn:hover {
          background: var(--bg-surface-subtle);
          color: var(--text-main);
        }

        .hero-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .brand-title {
          font-size: 20px;
          font-weight: 800;
          color: var(--text-main);
          letter-spacing: -0.02em;
          line-height: 1.1;
        }

        .brand-title-accent {
          background: linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .brand-tagline {
          font-size: 11px;
          color: var(--text-muted);
          margin-top: 2px;
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .theme-toggle-pill {
          display: flex;
          align-items: center;
          background: var(--bg-surface-subtle);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-full);
          padding: 3px;
          gap: 2px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .theme-icon {
          width: 22px;
          height: 22px;
          border-radius: var(--radius-full);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-muted);
          transition: all 0.2s ease;
        }

        .theme-icon.active {
          background: var(--bg-card);
          color: var(--text-main);
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
      `}</style>
    </header>
  );
};
