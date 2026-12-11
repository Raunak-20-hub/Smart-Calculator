
import React from "react";
import "./Button.css";

function Button({ label, onClick, extraClass = "" }) {
  return (
    <button
      type="button"
      className={`calculator-button ${extraClass}`}
      onClick={() => onClick(label)}
    >
      {label}
    </button>
  );
}

export default Button;
