import React, { useState } from 'react';
import { 
  FiEye, 
  FiEdit2, 
  FiTrash2, 
  FiStar,
  FiMoreVertical,
  FiTrendingUp,
  FiTrendingDown
} from 'react-icons/fi';
import './ProductTable.css';

const ProductTable = ({ searchQuery }) => {
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: 'id', direction: 'asc' });

  const products = [
    { 
      id: 1, 
      name: 'MacBook Pro 16" M2 Max', 
      sku: 'MBP16-M2-1TB', 
      category: 'Electronics', 
      price: '$3,499.99', 
      cost: '$2,800', 
      stock: 15, 
      status: 'In Stock',
      rating: 4.8,
      sales: 245,
      lastUpdated: '2024-01-15'
    },
    { 
      id: 2, 
      name: 'iPhone 14 Pro Max 256GB', 
      sku: 'IP14PM-256-MID', 
      category: 'Electronics', 
      price: '$1,199.99', 
      cost: '$950', 
      stock: 8, 
      status: 'Low Stock',
      rating: 4.7,
      sales: 189,
      lastUpdated: '2024-01-14'
    },
    { 
      id: 3, 
      name: 'AirPods Pro (2nd Generation)', 
      sku: 'APP2-WHT', 
      category: 'Electronics', 
      price: '$249.99', 
      cost: '$180', 
      stock: 50, 
      status: 'In Stock',
      rating: 4.6,
      sales: 156,
      lastUpdated: '2024-01-13'
    },
    { 
      id: 4, 
      name: 'Premium Office Chair Ergonomic', 
      sku: 'POC-ERG-BLK', 
      category: 'Furniture', 
      price: '$399.99', 
      cost: '$280', 
      stock: 12, 
      status: 'In Stock',
      rating: 4.5,
      sales: 89,
      lastUpdated: '2024-01-12'
    },
    { 
      id: 5, 
      name: 'Wireless Gaming Mouse RGB', 
      sku: 'WGM-RGB-BLK', 
      category: 'Electronics', 
      price: '$79.99', 
      cost: '$45', 
      stock: 0, 
      status: 'Out of Stock',
      rating: 4.3,
      sales: 132,
      lastUpdated: '2024-01-10'
    },
    { 
      id: 6, 
      name: '4K Ultra HD Smart TV 55"', 
      sku: 'TV-4K-55-SMART', 
      category: 'Electronics', 
      price: '$699.99', 
      cost: '$520', 
      stock: 5, 
      status: 'Low Stock',
      rating: 4.4,
      sales: 67,
      lastUpdated: '2024-01-09'
    },
    { 
      id: 7, 
      name: 'Professional Camera DSLR Kit', 
      sku: 'CAM-DSLR-PRO', 
      category: 'Electronics', 
      price: '$1,899.99', 
      cost: '$1,450', 
      stock: 3, 
      status: 'Low Stock',
      rating: 4.9,
      sales: 42,
      lastUpdated: '2024-01-08'
    },
    { 
      id: 8, 
      name: 'Bluetooth Noise Cancelling Headphones', 
      sku: 'BNC-HP-BLK', 
      category: 'Electronics', 
      price: '$199.99', 
      cost: '$140', 
      stock: 25, 
      status: 'In Stock',
      rating: 4.2,
      sales: 98,
      lastUpdated: '2024-01-07'
    },
  ];

  const getStatusClass = (status) => {
    switch(status) {
      case 'In Stock': return 'badge-success';
      case 'Low Stock': return 'badge-warning';
      case 'Out of Stock': return 'badge-danger';
      default: return 'badge-secondary';
    }
  };

  const getStockClass = (stock) => {
    if (stock === 0) return 'stock-out';
    if (stock < 10) return 'stock-low';
    if (stock < 20) return 'stock-medium';
    return 'stock-high';
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedProducts(products.map(p => p.id));
    } else {
      setSelectedProducts([]);
    }
  };

  const handleSelectProduct = (id) => {
    if (selectedProducts.includes(id)) {
      setSelectedProducts(selectedProducts.filter(productId => productId !== id));
    } else {
      setSelectedProducts([...selectedProducts, id]);
    }
  };

  const filteredProducts = searchQuery
    ? products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : products;

  return (
    <div className="product-table-container">
      {selectedProducts.length > 0 && (
        <div className="bulk-actions">
          <div className="bulk-selection">
            <span className="selected-count">{selectedProducts.length} products selected</span>
            <button className="btn btn-sm btn-secondary">Export Selected</button>
            <button className="btn btn-sm btn-danger">
              <FiTrash2 /> Delete Selected
            </button>
            <button className="btn btn-sm btn-outline" onClick={() => setSelectedProducts([])}>
              Clear Selection
            </button>
          </div>
        </div>
      )}
      
      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th style={{ width: '50px' }}>
                <input
                  type="checkbox"
                  checked={selectedProducts.length === products.length}
                  onChange={handleSelectAll}
                  className="row-checkbox"
                />
              </th>
              <th onClick={() => handleSort('id')}>
                ID
                {sortConfig.key === 'id' && (
                  <span className="sort-icon">
                    {sortConfig.direction === 'asc' ? '↑' : '↓'}
                  </span>
                )}
              </th>
              <th onClick={() => handleSort('name')}>
                Product Name
                {sortConfig.key === 'name' && (
                  <span className="sort-icon">
                    {sortConfig.direction === 'asc' ? '↑' : '↓'}
                  </span>
                )}
              </th>
              <th>SKU</th>
              <th onClick={() => handleSort('category')}>
                Category
                {sortConfig.key === 'category' && (
                  <span className="sort-icon">
                    {sortConfig.direction === 'asc' ? '↑' : '↓'}
                  </span>
                )}
              </th>
              <th onClick={() => handleSort('price')}>
                Price
                {sortConfig.key === 'price' && (
                  <span className="sort-icon">
                    {sortConfig.direction === 'asc' ? '↑' : '↓'}
                  </span>
                )}
              </th>
              <th>Cost</th>
              <th onClick={() => handleSort('stock')}>
                Stock
                {sortConfig.key === 'stock' && (
                  <span className="sort-icon">
                    {sortConfig.direction === 'asc' ? '↑' : '↓'}
                  </span>
                )}
              </th>
              <th>Status</th>
              <th>Sales</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product.id} className={selectedProducts.includes(product.id) ? 'selected' : ''}>
                <td>
                  <input
                    type="checkbox"
                    checked={selectedProducts.includes(product.id)}
                    onChange={() => handleSelectProduct(product.id)}
                    className="row-checkbox"
                  />
                </td>
                <td>
                  <span className="product-id">#{product.id}</span>
                </td>
                <td>
                  <div className="product-info-cell">
                    <div className="product-image-small">
                      {product.id % 2 === 0 ? '📱' : '💻'}
                    </div>
                    <div className="product-details">
                      <h4 className="product-name">{product.name}</h4>
                      <div className="product-rating">
                        <FiStar className="star-icon" />
                        <span>{product.rating}</span>
                        <span className="product-updated">Updated: {product.lastUpdated}</span>
                      </div>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="sku-code">{product.sku}</span>
                </td>
                <td>
                  <span className="category-tag">{product.category}</span>
                </td>
                <td>
                  <span className="product-price">{product.price}</span>
                </td>
                <td>
                  <span className="product-cost">{product.cost}</span>
                  <div className="profit-margin">
                    <span className="margin-value">+25%</span>
                    <FiTrendingUp className="trend-up" />
                  </div>
                </td>
                <td>
                  <div className="stock-cell">
                    <div className="stock-bar">
                      <div 
                        className={`stock-fill ${getStockClass(product.stock)}`}
                        style={{ width: `${Math.min(product.stock, 100)}%` }}
                      ></div>
                    </div>
                    <span className="stock-value">{product.stock} units</span>
                  </div>
                </td>
                <td>
                  <span className={`badge ${getStatusClass(product.status)}`}>
                    {product.status}
                  </span>
                </td>
                <td>
                  <div className="sales-cell">
                    <span className="sales-value">{product.sales}</span>
                    <div className="sales-trend">
                      {product.sales > 100 ? (
                        <FiTrendingUp className="trend-up" />
                      ) : (
                        <FiTrendingDown className="trend-down" />
                      )}
                      <span className="trend-percent">+12%</span>
                    </div>
                  </div>
                </td>
                <td>
                  <div className="action-buttons">
                    <button className="action-btn view-btn" title="View">
                      <FiEye />
                    </button>
                    <button className="action-btn edit-btn" title="Edit">
                      <FiEdit2 />
                    </button>
                    <button className="action-btn delete-btn" title="Delete">
                      <FiTrash2 />
                    </button>
                    <button className="action-btn more-btn" title="More">
                      <FiMoreVertical />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {filteredProducts.length === 0 && (
        <div className="empty-table">
          <div className="empty-icon">📦</div>
          <h3>No products found</h3>
          <p>Try adjusting your search or filter to find what you're looking for.</p>
        </div>
      )}
    </div>
  );
};

export default ProductTable;