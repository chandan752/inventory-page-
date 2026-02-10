import React, { useState } from 'react';
import ProductTable from '../components/Inventory/ProductTable';
import AddProductModal from '../components/Inventory/AddProductModal';
import CategoryFilter from '../components/Inventory/CategoryFilter';
import { 
  FiPlus, 
  FiFilter, 
  FiDownload, 
  FiUpload,
  FiSearch,
  FiGrid,
  FiList
} from 'react-icons/fi';
import './Inventory.css';

const Inventory = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState('list');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { value: 'all', label: 'All Categories', count: 1248 },
    { value: 'electronics', label: 'Electronics', count: 342 },
    { value: 'clothing', label: 'Clothing', count: 189 },
    { value: 'books', label: 'Books', count: 156 },
    { value: 'home', label: 'Home & Kitchen', count: 287 },
    { value: 'sports', label: 'Sports', count: 94 },
    { value: 'beauty', label: 'Beauty', count: 67 },
  ];

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <div className="inventory">
      <div className="inventory-header">
        <div>
          <h1>Inventory Management</h1>
          <p>Manage all your products in one place</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-secondary">
            <FiDownload /> Export
          </button>
          <button className="btn btn-secondary">
            <FiUpload /> Import
          </button>
          <button 
            className="btn btn-primary"
            onClick={() => setShowAddModal(true)}
          >
            <FiPlus /> Add Product
          </button>
        </div>
      </div>

      <div className="inventory-tools">
        <div className="search-box">
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search products by name, SKU, or category..."
            value={searchQuery}
            onChange={handleSearch}
            className="search-input"
          />
          {searchQuery && (
            <button className="clear-search" onClick={() => setSearchQuery('')}>
              Clear
            </button>
          )}
        </div>
        
        <div className="view-controls">
          <button 
            className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            <FiGrid />
          </button>
          <button 
            className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            <FiList />
          </button>
        </div>
      </div>

      <CategoryFilter 
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <div className="inventory-content">
        <div className="inventory-header-bar">
          <div className="inventory-stats">
            <span className="stat-label">Showing</span>
            <span className="stat-value">1,248 Products</span>
            <span className="stat-divider">•</span>
            <span className="stat-label">In Stock</span>
            <span className="stat-value">1,042 items</span>
          </div>
          <div className="inventory-filters">
            <button className="btn btn-sm btn-secondary">
              <FiFilter /> Filter
            </button>
            <select className="sort-select">
              <option>Sort by: Newest</option>
              <option>Sort by: Name A-Z</option>
              <option>Sort by: Price Low-High</option>
              <option>Sort by: Price High-Low</option>
              <option>Sort by: Stock Level</option>
            </select>
          </div>
        </div>

        {viewMode === 'list' ? (
          <ProductTable searchQuery={searchQuery} />
        ) : (
          <div className="products-grid">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
              <div key={item} className="product-card">
                <div className="product-image">
                  <div className="image-placeholder">
                    {item % 2 === 0 ? '📱' : '💻'}
                  </div>
                  <span className="product-badge badge-success">In Stock</span>
                </div>
                <div className="product-info">
                  <h3 className="product-name">Product {item}</h3>
                  <p className="product-category">Electronics</p>
                  <div className="product-price">$299.99</div>
                  <div className="product-stock">
                    <span className="stock-label">Stock:</span>
                    <span className="stock-value">45 units</span>
                  </div>
                </div>
                <div className="product-actions">
                  <button className="btn btn-sm btn-outline">Edit</button>
                  <button className="btn btn-sm btn-danger">Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="inventory-footer">
        <div className="pagination">
          <button className="pagination-btn disabled">Previous</button>
          <button className="pagination-btn active">1</button>
          <button className="pagination-btn">2</button>
          <button className="pagination-btn">3</button>
          <span className="pagination-dots">...</span>
          <button className="pagination-btn">10</button>
          <button className="pagination-btn">Next</button>
        </div>
        <div className="page-info">
          Showing 1-20 of 1,248 products
        </div>
      </div>

      {showAddModal && (
        <AddProductModal 
          onClose={() => setShowAddModal(false)}
          categories={categories.filter(c => c.value !== 'all')}
        />
      )}
    </div>
  );
};

export default Inventory;