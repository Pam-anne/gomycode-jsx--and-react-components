import React from "react";
import product from "../product";

const Name = () => {
  return (
    <div className="product-name-wrap">
      <h2 className="product-title">{product.name}</h2>
      <p className="product-category">{product.badge}</p>
    </div>
  );
};

export default Name;
