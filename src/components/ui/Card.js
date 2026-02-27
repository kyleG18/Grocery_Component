import React from "react";
import "./card.css";

function ImageCard({ image, title, description, price }) {
  return (
    <div className="image-card">
      <div className="image-wrapper">
        <img src={image} alt={title} />
      </div>

      <div className="card-content">
        <h3>{title}</h3>
        <p className="description">{description}</p>
        {price && <p className="price">₱{price}</p>}
        <button className="card-btn">Add to Cart</button>
      </div>
    </div>
  );
}

export default ImageCard;