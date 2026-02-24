import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { title, description, tags, productName, category } = product;

  return (
    <div className="product-card">
      <div className="card-header">
        <span className="badge">{category}</span>
      </div>
      
      <div className="card-body">
        <h3 className="title">{title}</h3>
        <p className="description">{description}</p>
        
        <div className="tags">
          {tags.map((tag, index) => (
            <span key={index} className="tag">#{tag}</span>
          ))}
        </div>
        
        <div className="meta">
          <span className="product-name">{productName}</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;