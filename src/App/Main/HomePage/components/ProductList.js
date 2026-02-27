import React from "react";
import products from "./data";
import ImageCard from "../../../../components/ui/Card";
import "./ProductList.css";

function ProductList() {
  return (
    <div className="product-section">
      <h2>Available Products</h2>

      <div className="grid">
        {products.map((item) => (
          <ImageCard
            key={item.id}
            image={item.image}
            title={item.name}
            description="Available in store"
            price={item.price}
          />
        ))}
      </div>
    </div>
  );
}

export default ProductList;