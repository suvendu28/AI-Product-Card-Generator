import React, { useState } from 'react';
import './ProductForm.css';

const ProductForm = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState({
    productName: '',
    category: ''
  });

  const categories = [
    'Electronics', 'Fashion', 'Home & Garden', 'Sports',
    'Books', 'Beauty', 'Toys', 'Automotive'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.productName.trim() && formData.category.trim()) {
      onSubmit(formData);
    }
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} className="product-form">
        <h2>Enter Product Details</h2>
        
        <div className="form-group">
          <label>Product Name *</label>
          <input
            type="text"
            name="productName"
            value={formData.productName}
            onChange={handleChange}
            placeholder="e.g., Wireless Headphones"
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label>Category *</label>
          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            placeholder="e.g., Electronics"
            required
            disabled={loading}
            list="categories"
          />
          <datalist id="categories">
            {categories.map(cat => (
              <option key={cat} value={cat} />
            ))}
          </datalist>
        </div>

        <button 
          type="submit" 
          className="submit-btn"
          disabled={loading || !formData.productName.trim() || !formData.category.trim()}
        >
          {loading ? 'Calling Gemini API...' : 'Generate with AI'}
        </button>

        <p className="form-note">
          Using Google Gemini API
        </p>
      </form>
    </div>
  );
};

export default ProductForm;