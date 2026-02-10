import React from 'react';
import './CategoryFilter.css';

const CategoryFilter = ({ categories, selectedCategory, onCategoryChange }) => {
  return (
    <div className="category-filter">
      <div className="filter-header">
        <h3 className="filter-title">Categories</h3>
        <span className="filter-count">{categories.length} categories</span>
      </div>
      
      <div className="filter-tags">
        {categories.map((category) => (
          <button
            key={category.value}
            className={`filter-tag ${selectedCategory === category.value ? 'active' : ''}`}
            onClick={() => onCategoryChange(category.value)}
          >
            <span className="tag-label">{category.label}</span>
            <span className="tag-count">{category.count}</span>
          </button>
        ))}
      </div>
      
      <div className="filter-actions">
        <button className="filter-action-btn">
          <span className="filter-action-icon">+</span>
          Add Category
        </button>
        <button className="filter-action-btn">
          <span className="filter-action-icon">⚙️</span>
          Manage
        </button>
      </div>
    </div>
  );
};

export default CategoryFilter;