
import React from "react";
import Button from "./Button.jsx";
import "./Keypad.css";

const keys = [
  "C", "DEL", "÷", "×",
  "7", "8", "9", "-",
  "4", "5", "6", "+",
  "1", "2", "3", "=",
  "0", "."
];

function Keypad({ onButtonClick }) {
  return (
    <div className="keypad">
      {keys.map((key) => (
        <Button
          key={key}
          label={key}
          onClick={onButtonClick}
          extraClass={key === "=" ? "equals" : ""}
        />
      ))}
    </div>
  );
}

export default Keypad;
