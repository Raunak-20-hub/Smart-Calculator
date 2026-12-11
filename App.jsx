
import React, { useState } from "react";
import Display from "./components/Display.jsx";
import Keypad from "./components/Keypad.jsx";
import { computeResult } from "./utils/calculator.js";
import "./App.css";

function App() {
  const [value, setValue] = useState("0");
  const [history, setHistory] = useState("");
  const [storedValue, setStoredValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForNumber, setWaitingForNumber] = useState(false);
  const [justCalculated, setJustCalculated] = useState(false);

  function handleDigit(digit) {
    if (
      value === "Cannot divide by 0" ||
      value === "Error" ||
      justCalculated ||
      waitingForNumber
    ) {
      setValue(digit);
      if (justCalculated || value === "Error" || value === "Cannot divide by 0") {
        setHistory("");
      }
      setWaitingForNumber(false);
      setJustCalculated(false);
    } else if (value === "0") {
      setValue(digit);
    } else {
      setValue(value + digit);
    }
  }

  function handleDecimal() {
    if (justCalculated || waitingForNumber || value === "Error" ||
        value === "Cannot divide by 0") {
      setValue("0.");
      setHistory(justCalculated ? "" : history);
      setWaitingForNumber(false);
      setJustCalculated(false);
    } else if (!value.includes(".")) {
      setValue(value + ".");
    }
  }

  function handleOperator(nextOperator) {
    if (value === "Error" || value === "Cannot divide by 0") return;

    if (storedValue !== null && operator !== null && !waitingForNumber) {
      const result = computeResult(storedValue, value, operator);

      if (typeof result === "string") {
        setValue(result);
        setStoredValue(null);
        setOperator(null);
        setJustCalculated(true);
        return;
      }

      setHistory(`${storedValue} ${operator} ${value} = ${result}`);
      setStoredValue(String(result));
      setValue(String(result));
    } else if (storedValue === null) {
      setStoredValue(value);
    }

    setOperator(nextOperator);
    setWaitingForNumber(true);
    setJustCalculated(false);
  }

  function handleEquals() {
    if (storedValue === null || operator === null || waitingForNumber) {
      return;
    }

    const result = computeResult(storedValue, value, operator);

    setHistory(`${storedValue} ${operator} ${value} =`);
    setValue(String(result));
    setStoredValue(null);
    setOperator(null);
    setWaitingForNumber(false);
    setJustCalculated(true);
  }

  function handleClear() {
    setValue("0");
    setHistory("");
    setStoredValue(null);
    setOperator(null);
    setWaitingForNumber(false);
    setJustCalculated(false);
  }

  function handleDelete() {
    if (justCalculated || value === "Error" ||
        value === "Cannot divide by 0") {
      handleClear();
    } else if (waitingForNumber && operator !== null) {
      setOperator(null);
      setStoredValue(null);
      setWaitingForNumber(false);
      setHistory("");
    } else if (value.length <= 1) {
      setValue("0");
    } else {
      setValue(value.slice(0, -1));
    }
  }

  function handleButtonClick(label) {
    if (/^[0-9]$/.test(label)) {
      handleDigit(label);
    } else if (label === ".") {
      handleDecimal();
    } else if (label === "C") {
      handleClear();
    } else if (label === "DEL") {
      handleDelete();
    } else if (label === "=") {
      handleEquals();
    } else if (["+", "-", "×", "÷"].includes(label)) {
      handleOperator(label);
    }
  }

  return (
    <main className="page">
      <section className="calculator">
        <h1>Interactive Calculator</h1>
        <Display history={history} value={value} />
        <Keypad onButtonClick={handleButtonClick} />
        <p className="calculator-note">React + Vite Calculator</p>
      </section>
    </main>
  );
}

export default App;
