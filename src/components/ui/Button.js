import React from "react";
import "./button.css";

function Button({ label, onClick }) {
  return (
    <button className="ui-btn" onClick={onClick}>
      {label}
    </button>
  );
}

export default Button;