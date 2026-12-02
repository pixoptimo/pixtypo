import React from "react";
import { Sun, Moon, X } from "lucide-react";
import { PixtypoIcon, PixtypoWordmark } from "./PixtypoLogo";

interface HeaderProps {
  theme: "light" | "dark";
  isStandalone?: boolean;
  onToggleTheme: () => void;
  onClosePlugin?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  theme,
  isStandalone = false,
  onToggleTheme,
  onClosePlugin,
}) => {
  return (
    <header className="plugin-header">
      {/* Top Window Bar (shown only in standalone browser preview; Figma provides native chrome) */}
      {isStandalone && (
        <div className="window-bar">
          <div className="brand-badge">
            <div className="logo-icon">
              <PixtypoIcon height={13} letterFill="#FFFFFF" />
            </div>
            <span className="window-title">Pixtypo</span>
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
      )}

      {/* Hero Header Row */}
      <div className="hero-header-row">
        <div className="brand-lockup">
          <div className="brand-icon-badge" aria-hidden="true">
            <PixtypoIcon height={18} letterFill="#FFFFFF" />
          </div>
          <div className="brand-text-col">
            <h1 className="brand-title">
              <PixtypoWordmark height={21} className="brand-wordmark-svg" />
            </h1>
            <p className="brand-tagline">Beautiful Typography Effects for Figma</p>
          </div>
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
          padding: 12px 16px 10px 16px;
          display: flex;
          flex-direction: column;
          gap: 10px;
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
          width: 24px;
          height: 24px;
          padding: 3px;
          background: #111111;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        [data-theme="dark"] .logo-icon {
          background: #1E293B;
          border: 1px solid var(--border-light);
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
          gap: 12px;
        }

        .brand-lockup {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 10px;
        }

        .brand-icon-badge {
          width: 34px;
          height: 34px;
          border-radius: 9px;
          background: #111111;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          box-shadow: 0 2px 6px rgba(17, 17, 17, 0.16);
        }

        [data-theme="dark"] .brand-icon-badge {
          background: #1E293B;
          border: 1px solid var(--border-light);
        }

        .brand-text-col {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .brand-title {
          display: flex;
          align-items: center;
          line-height: 1;
          color: var(--text-main);
        }

        .brand-wordmark-svg {
          display: block;
          color: var(--text-main);
        }

        .brand-tagline {
          font-size: 11px;
          color: var(--text-muted);
          margin-top: 4px;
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
