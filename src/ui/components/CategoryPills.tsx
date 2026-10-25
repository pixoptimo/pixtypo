import React from "react";
import { EffectCategory } from "../../shared/types/effect";

interface CategoryPillsProps {
  categories: EffectCategory[];
  activeCategory: EffectCategory;
  onSelectCategory: (category: EffectCategory) => void;
}

export const CategoryPills: React.FC<CategoryPillsProps> = ({
  categories,
  activeCategory,
  onSelectCategory,
}) => {
  return (
    <>
      <div className="category-pills-wrap">
        {categories.map((cat) => {
          const isActive = cat === activeCategory;
          return (
            <button
              key={cat}
              className={`category-pill ${isActive ? "active" : ""}`}
              onClick={() => onSelectCategory(cat)}
              type="button"
            >
              {cat}
            </button>
          );
        })}
      </div>

      <style>{`
        .category-pills-wrap {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 6px;
          padding: 8px 16px 4px 16px;
          width: 100%;
          box-sizing: border-box;
          flex-shrink: 0;
          min-height: min-content;
        }

        .category-pill {
          padding: 5px 12px;
          border-radius: var(--radius-full);
          font-size: 11px;
          font-weight: 600;
          color: var(--text-secondary);
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.15s cubic-bezier(0.16, 1, 0.3, 1);
          user-select: none;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03);
          height: 28px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .category-pill:hover {
          color: var(--text-main);
          border-color: var(--text-secondary);
          background: var(--bg-surface-subtle);
        }

        .category-pill.active {
          background: var(--brand-primary);
          color: #FFFFFF;
          border-color: var(--brand-primary);
          box-shadow: 0 2px 8px rgba(99, 102, 241, 0.28);
        }
      `}</style>
    </>
  );
};
