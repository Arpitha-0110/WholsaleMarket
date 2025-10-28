import React from 'react';
import './style.css';

function ProductCard({ name, price, image }) {
  return (
    <div className="product-card">
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p>₹{price} per unit</p>
      <button>Add to Cart</button>
    </div>
  );
}

export default ProductCard;
