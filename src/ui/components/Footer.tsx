import React from "react";
import { HelpCircle, BookOpen, ExternalLink } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="plugin-footer">
      <div className="footer-links-left">
        <button
          className="footer-btn"
          onClick={() => window.open("https://pixoptimo.com/help", "_blank")}
        >
          <HelpCircle size={14} />
          <span>Help</span>
        </button>
        <button
          className="footer-btn"
          onClick={() => window.open("https://pixoptimo.com/tutorials", "_blank")}
        >
          <BookOpen size={14} />
          <span>Tutorials</span>
        </button>
      </div>

      <div className="footer-links-right">
        <a
          href="https://pixoptimo.com"
          target="_blank"
          rel="noreferrer"
          className="branding-link"
        >
          <span>Pixoptimo</span>
          <ExternalLink size={12} />
        </a>
      </div>

      <style>{`
        .plugin-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 16px;
          border-top: 1px solid var(--border-subtle);
          background: var(--bg-card);
          font-size: 12px;
          margin-top: auto;
        }

        .footer-links-left {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .footer-btn {
          display: flex;
          align-items: center;
          gap: 5px;
          color: var(--text-secondary);
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          transition: color 0.15s ease;
        }

        .footer-btn:hover {
          color: var(--brand-primary);
        }

        .footer-links-right {
          display: flex;
          align-items: center;
        }

        .branding-link {
          display: flex;
          align-items: center;
          gap: 4px;
          color: var(--text-muted);
          text-decoration: none;
          font-size: 12px;
          font-weight: 500;
          transition: color 0.15s ease;
        }

        .branding-link:hover {
          color: var(--text-main);
        }
      `}</style>
    </footer>
  );
};
