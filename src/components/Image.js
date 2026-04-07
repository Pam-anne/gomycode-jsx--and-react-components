import React from "react";
import product from "../product";

const Image = () => {
  return (
    <div className="product-image-wrap">
      <img src={product.image} alt={product.name} className="product-image" />
      <span className="discount-badge">{product.discount}</span>
      {product.inStock ? (
        <span className="stock-badge stock-available">✓ In Stock</span>
      ) : (
        <span className="stock-badge stock-unavailable">Out of Stock</span>
      )}
    </div>
  );
};

export default Image;
