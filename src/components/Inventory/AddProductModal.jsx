import React, { useState } from 'react';
import { FiX, FiUpload, FiCamera, FiPackage, FiDollarSign, FiHash, FiTag } from 'react-icons/fi';
import './AddProductModal.css';

const AddProductModal = ({ onClose, categories }) => {
  const [product, setProduct] = useState({
    name: '',
    sku: '',
    category: '',
    price: '',
    cost: '',
    stock: '',
    description: '',
    images: [],
    weight: '',
    dimensions: {
      length: '',
      width: '',
      height: ''
    },
    tags: [],
    isActive: true,
    taxIncluded: true
  });

  const [newTag, setNewTag] = useState('');
  const [activeTab, setActiveTab] = useState('basic');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Product added:', product);
    alert('Product added successfully!');
    onClose();
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setProduct(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setProduct(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    // In a real app, you would upload to a server
    const newImages = files.map(file => ({
      id: Date.now() + Math.random(),
      name: file.name,
      url: URL.createObjectURL(file),
      size: file.size
    }));
    
    setProduct(prev => ({
      ...prev,
      images: [...prev.images, ...newImages]
    }));
  };

  const handleRemoveImage = (id) => {
    setProduct(prev => ({
      ...prev,
      images: prev.images.filter(img => img.id !== id)
    }));
  };

  const handleAddTag = () => {
    if (newTag.trim() && !product.tags.includes(newTag.trim())) {
      setProduct(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()]
      }));
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setProduct(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const generateSKU = () => {
    const sku = `PROD-${Date.now().toString().slice(-6)}-${Math.random().toString(36).substr(2, 3).toUpperCase()}`;
    setProduct(prev => ({ ...prev, sku }));
  };

  return (
    <div className="modal-overlay">
      <div className="product-modal">
        <div className="modal-header">
          <div>
            <h2>Add New Product</h2>
            <p>Fill in the details to add a new product to your inventory</p>
          </div>
          <button className="close-btn" onClick={onClose}>
            <FiX />
          </button>
        </div>

        <div className="modal-tabs">
          <button 
            className={`tab-btn ${activeTab === 'basic' ? 'active' : ''}`}
            onClick={() => setActiveTab('basic')}
          >
            Basic Info
          </button>
          <button 
            className={`tab-btn ${activeTab === 'images' ? 'active' : ''}`}
            onClick={() => setActiveTab('images')}
          >
            Images
          </button>
          <button 
            className={`tab-btn ${activeTab === 'advanced' ? 'active' : ''}`}
            onClick={() => setActiveTab('advanced')}
          >
            Advanced
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-content">
            {activeTab === 'basic' && (
              <div className="tab-content">
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">
                      <FiPackage className="label-icon" />
                      Product Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={product.name}
                      onChange={handleChange}
                      required
                      className="form-control"
                      placeholder="Enter product name"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      <FiHash className="label-icon" />
                      SKU
                    </label>
                    <div className="input-with-action">
                      <input
                        type="text"
                        name="sku"
                        value={product.sku}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="Product SKU"
                      />
                      <button 
                        type="button" 
                        className="generate-btn"
                        onClick={generateSKU}
                      >
                        Generate
                      </button>
                    </div>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Category *</label>
                    <select
                      name="category"
                      value={product.category}
                      onChange={handleChange}
                      required
                      className="form-control"
                    >
                      <option value="">Select Category</option>
                      {categories.map((category) => (
                        <option key={category.value} value={category.value}>
                          {category.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      <FiTag className="label-icon" />
                      Tags
                    </label>
                    <div className="tags-input">
                      <div className="tags-container">
                        {product.tags.map((tag, index) => (
                          <span key={index} className="tag">
                            {tag}
                            <button 
                              type="button"
                              className="tag-remove"
                              onClick={() => handleRemoveTag(tag)}
                            >
                              ×
                            </button>
                          </span>
                        ))}
                      </div>
                      <div className="tag-input-group">
                        <input
                          type="text"
                          value={newTag}
                          onChange={(e) => setNewTag(e.target.value)}
                          className="tag-input"
                          placeholder="Add tag..."
                          onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
                        />
                        <button 
                          type="button" 
                          className="tag-add-btn"
                          onClick={handleAddTag}
                        >
                          Add
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">
                      <FiDollarSign className="label-icon" />
                      Selling Price *
                    </label>
                    <div className="input-with-prefix">
                      <span className="input-prefix">$</span>
                      <input
                        type="number"
                        name="price"
                        value={product.price}
                        onChange={handleChange}
                        required
                        min="0"
                        step="0.01"
                        className="form-control"
                        placeholder="0.00"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Cost Price</label>
                    <div className="input-with-prefix">
                      <span className="input-prefix">$</span>
                      <input
                        type="number"
                        name="cost"
                        value={product.cost}
                        onChange={handleChange}
                        min="0"
                        step="0.01"
                        className="form-control"
                        placeholder="0.00"
                      />
                    </div>
                    {product.price && product.cost && (
                      <div className="profit-margin-display">
                        <span className="margin-label">Profit Margin:</span>
                        <span className="margin-value">
                          {((product.price - product.cost) / product.cost * 100).toFixed(1)}%
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Stock Quantity *</label>
                    <input
                      type="number"
                      name="stock"
                      value={product.stock}
                      onChange={handleChange}
                      required
                      min="0"
                      className="form-control"
                      placeholder="0"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea
                    name="description"
                    value={product.description}
                    onChange={handleChange}
                    rows="4"
                    className="form-control"
                    placeholder="Enter product description..."
                  />
                  <div className="form-text">Describe your product in detail</div>
                </div>
              </div>
            )}

            {activeTab === 'images' && (
              <div className="tab-content">
                <div className="upload-section">
                  <div className="upload-area" onClick={() => document.getElementById('image-upload').click()}>
                    <FiUpload className="upload-icon" />
                    <h3>Upload Product Images</h3>
                    <p>Drag & drop images here or click to browse</p>
                    <p className="upload-hint">Supports JPG, PNG, GIF up to 5MB</p>
                    <input
                      type="file"
                      id="image-upload"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      style={{ display: 'none' }}
                    />
                  </div>

                  {product.images.length > 0 && (
                    <div className="image-grid">
                      {product.images.map((image, index) => (
                        <div key={image.id} className="image-preview">
                          <img src={image.url} alt={`Product ${index + 1}`} />
                          <div className="image-overlay">
                            <button
                              type="button"
                              className="image-remove"
                              onClick={() => handleRemoveImage(image.id)}
                            >
                              <FiX />
                            </button>
                            <span className="image-name">{image.name}</span>
                          </div>
                          {index === 0 && <span className="primary-badge">Primary</span>}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'advanced' && (
              <div className="tab-content">
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Weight (kg)</label>
                    <input
                      type="number"
                      name="weight"
                      value={product.weight}
                      onChange={handleChange}
                      min="0"
                      step="0.01"
                      className="form-control"
                      placeholder="0.00"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Dimensions (cm)</label>
                    <div className="dimensions-input">
                      <input
                        type="number"
                        name="dimensions.length"
                        value={product.dimensions.length}
                        onChange={handleChange}
                        min="0"
                        className="dimension-input"
                        placeholder="L"
                      />
                      <span className="dimension-separator">×</span>
                      <input
                        type="number"
                        name="dimensions.width"
                        value={product.dimensions.width}
                        onChange={handleChange}
                        min="0"
                        className="dimension-input"
                        placeholder="W"
                      />
                      <span className="dimension-separator">×</span>
                      <input
                        type="number"
                        name="dimensions.height"
                        value={product.dimensions.height}
                        onChange={handleChange}
                        min="0"
                        className="dimension-input"
                        placeholder="H"
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Barcode / ISBN</label>
                  <input
                    type="text"
                    name="barcode"
                    value={product.barcode}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter barcode or ISBN"
                  />
                </div>

                <div className="checkbox-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="isActive"
                      checked={product.isActive}
                      onChange={handleChange}
                      className="checkbox-input"
                    />
                    <span className="checkbox-custom"></span>
                    Product is active and visible to customers
                  </label>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="taxIncluded"
                      checked={product.taxIncluded}
                      onChange={handleChange}
                      className="checkbox-input"
                    />
                    <span className="checkbox-custom"></span>
                    Price includes tax
                  </label>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="trackInventory"
                      checked={product.trackInventory}
                      onChange={handleChange}
                      className="checkbox-input"
                    />
                    <span className="checkbox-custom"></span>
                    Track inventory for this product
                  </label>
                </div>
              </div>
            )}
          </div>

          <div className="modal-footer">
            <div className="footer-actions">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Save Product
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProductModal;