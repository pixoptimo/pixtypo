import React, { useState, useMemo } from "react";
import { Header } from "../components/Header";
import { SelectedTextCard } from "../components/SelectedTextCard";
import { SearchAndSort, SortOption } from "../components/SearchAndSort";
import { CategoryPills } from "../components/CategoryPills";
import { EffectCard } from "../components/EffectCard";
import { Footer } from "../components/Footer";
import { TypographyEffect, EffectCategory } from "../../shared/types/effect";
import { TextSelectionInfo } from "../../shared/types/selection";

interface BrowserScreenProps {
  effects: TypographyEffect[];
  selection: TextSelectionInfo;
  theme: "light" | "dark";
  onToggleTheme: () => void;
  onSelectEffect: (effect: TypographyEffect) => void;
  onClosePlugin?: () => void;
}

export const BrowserScreen: React.FC<BrowserScreenProps> = ({
  effects,
  selection,
  theme,
  onToggleTheme,
  onSelectEffect,
  onClosePlugin,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<EffectCategory>("All");
  const [sortOption, setSortOption] = useState<SortOption>("recommended");
  const [showProModal, setShowProModal] = useState(false);

  // Derive categories list
  const categories: EffectCategory[] = [
    "All",
    "3D",
    "Glass",
    "Metallic",
    "Emboss",
    "Glow",
    "Pop",
  ];

  // Filter & sort effects
  const filteredEffects = useMemo(() => {
    let result = [...effects];

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (e) =>
          e.name.toLowerCase().includes(q) ||
          e.tagline.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (activeCategory !== "All") {
      result = result.filter(
        (e) => e.category.toLowerCase() === activeCategory.toLowerCase()
      );
    }

    // Sorting
    switch (sortOption) {
      case "az":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "free":
        result.sort((a, b) => (a.tier === "free" ? -1 : 1));
        break;
      case "pro":
        result.sort((a, b) => (a.tier === "pro" ? -1 : 1));
        break;
      case "newest":
      case "recommended":
      default:
        // Keep default curated order
        break;
    }

    return result;
  }, [effects, searchQuery, activeCategory, sortOption]);

  return (
    <div className="browser-screen">
      {/* 1. Header */}
      <Header
        theme={theme}
        onToggleTheme={onToggleTheme}
        onOpenProModal={() => setShowProModal(true)}
        onClosePlugin={onClosePlugin}
      />

      {/* Main Scrollable Content */}
      <div className="browser-scroll-body">
        {/* 2. Selected Text Card */}
        <SelectedTextCard selection={selection} />

        {/* 3. Search and Sort Controls */}
        <SearchAndSort
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortOption={sortOption}
          onSortChange={setSortOption}
        />

        {/* 4. Category Pills */}
        <CategoryPills
          categories={categories}
          activeCategory={activeCategory}
          onSelectCategory={(cat) => {
            setActiveCategory(cat);
          }}
        />

        {/* 5. Section Header */}
        <div className="effects-section-header">
          <h2 className="section-title">
            {activeCategory === "3D" ? "3D Typography Options" : "Typography Effects"}
          </h2>
          <span className="section-count">{filteredEffects.length} styles</span>
        </div>

        {/* 6. Effects 2-Column Grid */}
        <div className="effects-grid">
          {filteredEffects.map((effect) => (
            <EffectCard
              key={effect.id}
              effect={effect}
              lettermark={selection.lettermark || "Ag"}
              onClick={() => onSelectEffect(effect)}
            />
          ))}

          {filteredEffects.length === 0 && (
            <div className="no-results-state">
              <p className="no-results-title">No matching effects found</p>
              <p className="no-results-desc">
                Try searching with a different term or clear the filter.
              </p>
              <button
                className="reset-filters-btn"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All");
                }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 7. Footer */}
      <Footer />

      {/* Optional Pro Modal */}
      {showProModal && (
        <div className="pro-modal-overlay" onClick={() => setShowProModal(false)}>
          <div className="pro-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="pro-modal-crown">👑</div>
            <h3 className="pro-modal-title">Upgrade to PixTypo Pro</h3>
            <p className="pro-modal-desc">
              Unlock advanced typography styles including Neon, Retro ribbons, Chrome, Glass,
              and unlimited high-resolution rendering.
            </p>
            <div className="pro-modal-features">
              <div>✦ All Pro Typography Effects</div>
              <div>✦ Advanced Lighting & Materials</div>
              <div>✦ Free Lifetime Updates</div>
            </div>
            <button className="pro-modal-cta" onClick={() => setShowProModal(false)}>
              Get Pro Access
            </button>
          </div>
        </div>
      )}

      <style>{`
        .browser-screen {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          background: var(--bg-app);
          overflow: hidden;
          overflow-x: hidden !important;
        }

        .browser-scroll-body {
          flex: 1;
          overflow-y: auto;
          overflow-x: hidden !important;
          display: flex;
          flex-direction: column;
          padding-bottom: 16px;
          width: 100%;
          box-sizing: border-box;
        }

        .effects-section-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 16px 8px 16px;
        }

        .section-title {
          font-size: 15px;
          font-weight: 700;
          color: var(--text-main);
          letter-spacing: -0.01em;
        }

        .section-count {
          font-size: 12px;
          color: var(--text-muted);
          font-weight: 500;
        }

        .effects-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
          padding: 0 16px;
          width: 100%;
          box-sizing: border-box;
        }

        .no-results-state {
          grid-column: 1 / -1;
          padding: 36px 16px;
          text-align: center;
          background: var(--bg-card);
          border: 1px dashed var(--border-light);
          border-radius: var(--radius-lg);
          margin-top: 8px;
        }

        .no-results-title {
          font-size: 14px;
          font-weight: 600;
          color: var(--text-main);
        }

        .no-results-desc {
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 4px;
        }

        .reset-filters-btn {
          margin-top: 12px;
          padding: 6px 14px;
          background: var(--bg-surface-subtle);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-md);
          font-size: 12px;
          font-weight: 600;
          color: var(--brand-primary);
          cursor: pointer;
        }

        .reset-filters-btn:hover {
          background: var(--bg-surface-hover);
        }

        /* Pro Modal */
        .pro-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 100;
          padding: 20px;
        }

        .pro-modal-box {
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          padding: 24px;
          max-width: 320px;
          text-align: center;
          box-shadow: var(--shadow-lg);
          animation: modalPop 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes modalPop {
          from {
            transform: scale(0.95);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }

        .pro-modal-crown {
          font-size: 32px;
          margin-bottom: 8px;
        }

        .pro-modal-title {
          font-size: 18px;
          font-weight: 800;
          color: var(--text-main);
          letter-spacing: -0.02em;
        }

        .pro-modal-desc {
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 6px;
          line-height: 1.4;
        }

        .pro-modal-features {
          margin: 16px 0;
          text-align: left;
          background: var(--bg-surface-subtle);
          padding: 10px 14px;
          border-radius: var(--radius-md);
          font-size: 12px;
          font-weight: 500;
          color: var(--text-secondary);
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .pro-modal-cta {
          width: 100%;
          padding: 10px;
          border-radius: var(--radius-md);
          background: var(--brand-pro-gradient);
          color: #FFFFFF;
          font-weight: 700;
          font-size: 13px;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(99, 102, 241, 0.35);
        }
      `}</style>
    </div>
  );
};
