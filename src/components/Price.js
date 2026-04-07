import React from "react";
import product from "../product";

const Price = () => {
  return (
    <div className="price-row">
      <p className="product-price">{product.price}</p>
      <div className="price-meta">
        <span className="original-price">$159.99</span>
        <span className="savings-badge">Save $30</span>
      </div>
    </div>
  );
};

export default Price;
