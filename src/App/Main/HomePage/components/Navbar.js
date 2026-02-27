import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">🛒 kyleG Online Sari-Sari </div>

      <input
        type="text"
        className="search"
        placeholder="Search products..."
      />

      <div className="cart">
        🛍 Cart <span className="badge">2</span>
      </div>
    </nav>
  );
}

export default Navbar;