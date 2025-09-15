import React from "react";
import './index.css';

const categories = ["ALL", "STARTER", "MAIN COURSE", "SIDES", "DESSERT"];

export default function Filters(props) {
  const {
    activeCategory,
    onCategoryChange,
    searchTerm,
    onSearchChange,
    vegOnly,
    onVegOnlyChange
  } = props
  return (
    <div className="filters-container">
      <div className="tabs">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`tab-btn ${activeCategory === cat ? "active" : ""}`}
            onClick={() => onCategoryChange(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="controls">
        <input
          type="search"
          placeholder="Search dishes..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input"
        />

        <label className="veg-toggle">
          <input
            type="checkbox"
            checked={vegOnly}
            onChange={(e) => onVegOnlyChange(e.target.checked)}
          />
          Veg only
        </label>
      </div>
    </div>
  );
}
