import React from "react";
import "./grocery.css";

const Grocery = () => {
  return (
    <div className="grocery-app">
      {/* Navbar */}
      <nav className="navbar">
        <h1 className="logo">FreshGrocer</h1>
        <ul className="nav-links">
          <li>Home</li>
          <li>Categories</li>
          <li>Deals</li>
          <li>Contact</li>
        </ul>
        <button className="cart-btn">🛒 Cart</button>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <h2>Fresh Groceries Delivered to Your Door</h2>
        <p>Shop fruits, vegetables, dairy, and more at the best prices.</p>
        <button className="shop-btn">Shop Now</button>
      </section>

      {/* Product Section */}
      <section className="products">
        <h3>Popular Items</h3>
        <div className="product-grid">
          <div className="product-card">
            <img src="https://via.placeholder.com/150" alt="Apples" />
            <h4>Fresh Apples</h4>
            <p>₱120 / kg</p>
            <button>Add to Cart</button>
          </div>

          <div className="product-card">
            <img src="https://via.placeholder.com/150" alt="Milk" />
            <h4>Organic Milk</h4>
            <p>₱85 / liter</p>
            <button>Add to Cart</button>
          </div>

          <div className="product-card">
            <img src="https://via.placeholder.com/150" alt="Bread" />
            <h4>Whole Wheat Bread</h4>
            <p>₱60</p>
            <button>Add to Cart</button>
          </div>

          <div className="product-card">
            <img src="https://via.placeholder.com/150" alt="Vegetables" />
            <h4>Fresh Vegetables</h4>
            <p>₱150 / pack</p>
            <button>Add to Cart</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 FreshGrocer. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Grocery;