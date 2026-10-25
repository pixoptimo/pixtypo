import React from "react";
import { Search, ChevronDown, X } from "lucide-react";

export type SortOption = "recommended" | "az" | "newest" | "free" | "pro";

interface SearchAndSortProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortOption: SortOption;
  onSortChange: (option: SortOption) => void;
}

export const SearchAndSort: React.FC<SearchAndSortProps> = ({
  searchQuery,
  onSearchChange,
  sortOption,
  onSortChange,
}) => {
  return (
    <div className="search-and-sort-row">
      {/* Search Input */}
      <div className="search-box">
        <Search size={15} className="search-icon" />
        <input
          type="text"
          className="search-input"
          placeholder="Search effects..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchQuery && (
          <button
            className="clear-search-btn"
            onClick={() => onSearchChange("")}
            title="Clear search"
          >
            <X size={13} />
          </button>
        )}
      </div>

      {/* Sort Select */}
      <div className="sort-dropdown-wrap">
        <select
          className="sort-select"
          value={sortOption}
          onChange={(e) => onSortChange(e.target.value as SortOption)}
        >
          <option value="recommended">Recommended</option>
          <option value="az">A–Z</option>
          <option value="newest">Newest</option>
          <option value="free">Free First</option>
          <option value="pro">Pro First</option>
        </select>
        <ChevronDown size={14} className="sort-chevron" />
      </div>

      <style>{`
        .search-and-sort-row {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 16px 0 16px;
        }

        .search-box {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 8px;
          height: 38px;
          padding: 0 12px;
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-sm);
          transition: border-color 0.15s ease, box-shadow 0.15s ease;
        }

        .search-box:focus-within {
          border-color: var(--border-focus);
          box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.15);
        }

        .search-icon {
          color: var(--text-muted);
          flex-shrink: 0;
        }

        .search-input {
          flex: 1;
          border: none;
          background: transparent;
          font-size: 13px;
          color: var(--text-main);
        }

        .search-input::placeholder {
          color: var(--text-muted);
        }

        .clear-search-btn {
          width: 18px;
          height: 18px;
          border-radius: var(--radius-full);
          background: var(--bg-surface-subtle);
          color: var(--text-muted);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .clear-search-btn:hover {
          color: var(--text-main);
        }

        .sort-dropdown-wrap {
          position: relative;
          display: flex;
          align-items: center;
          height: 38px;
        }

        .sort-select {
          appearance: none;
          height: 100%;
          padding: 0 30px 0 14px;
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-md);
          font-size: 13px;
          font-weight: 500;
          color: var(--text-main);
          cursor: pointer;
          box-shadow: var(--shadow-sm);
          transition: border-color 0.15s ease;
        }

        .sort-select:hover {
          border-color: var(--text-muted);
        }

        .sort-select:focus {
          border-color: var(--border-focus);
          outline: none;
        }

        .sort-chevron {
          position: absolute;
          right: 10px;
          pointer-events: none;
          color: var(--text-muted);
        }
      `}</style>
    </div>
  );
};
