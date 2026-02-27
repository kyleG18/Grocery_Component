import React from "react";
import "./hero.css";

function Hero({ title, subtitle, buttonText }) {
  return (
    <div className="ui-hero">
      <div className="hero-content">
        <h1>{title}</h1>
        <p>{subtitle}</p>
        <button>{buttonText}</button>
      </div>
    </div>
  );
}

export default Hero;