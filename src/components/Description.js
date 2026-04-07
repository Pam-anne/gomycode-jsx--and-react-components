import React from "react";
import product from "../product";

const Description = () => {
  return (
    <div className="product-description-wrap">
      <p className="product-description">{product.description}</p>
      <button className="add-cart-btn">🛒 Add to Cart</button>
    </div>
  );
};

export default Description;
