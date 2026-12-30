"use client";

import { useState, useEffect, KeyboardEvent } from "react";

type Operation = "+" | "-" | "×" | "÷" | null;

export default function Calculator() {
  const [display, setDisplay] = useState("0");
  const [previousValue, setPreviousValue] = useState<string | null>(null);
  const [operation, setOperation] = useState<Operation>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputDigit = (digit: string) => {
    if (waitingForOperand) {
      setDisplay(digit);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === "0" ? digit : display + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay("0.");
      setWaitingForOperand(false);
    } else if (display.indexOf(".") === -1) {
      setDisplay(display + ".");
    }
  };

  const clear = () => {
    setDisplay("0");
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const inputPercent = () => {
    setDisplay(String(parseFloat(display) / 100));
    setWaitingForOperand(false);
  };

  const performOperation = (nextOperation: Operation) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(String(inputValue));
    } else if (operation) {
      const currentValue = previousValue || "0";
      const newValue = calculate(currentValue, inputValue, operation);

      setDisplay(String(newValue));
      setPreviousValue(String(newValue));
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = (
    firstValue: string,
    secondValue: number,
    operation: Operation
  ): number => {
    const first = parseFloat(firstValue);
    const second = secondValue;

    switch (operation) {
      case "+":
        return first + second;
      case "-":
        return first - second;
      case "×":
        return first * second;
      case "÷":
        return second !== 0 ? first / second : 0;
      default:
        return second;
    }
  };

  const handleEqual = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForOperand(true);
    }
  };

  const handleBackspace = () => {
    if (waitingForOperand) {
      return;
    }

    if (display.length === 1) {
      setDisplay("0");
    } else {
      setDisplay(display.slice(0, -1));
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    const { key } = e;

    if (key >= "0" && key <= "9") {
      inputDigit(key);
    } else if (key === ".") {
      inputDecimal();
    } else if (key === "Backspace") {
      handleBackspace();
    } else if (key === "Escape") {
      clear();
    } else if (key === "+" || key === "-") {
      performOperation(key);
    } else if (key === "*") {
      performOperation("×");
    } else if (key === "/") {
      e.preventDefault();
      performOperation("÷");
    } else if (key === "Enter" || key === "=") {
      e.preventDefault();
      handleEqual();
    }
  };

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown as unknown as EventListener);
    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown as unknown as EventListener
      );
    };
  });

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4"
      onKeyDown={(e) => handleKeyDown(e as KeyboardEvent)}
    >
      <div className="w-full max-w-md bg-black rounded-3xl shadow-2xl overflow-hidden">
        {/* Display */}
        <div className="p-6 bg-gradient-to-b from-gray-800 to-gray-900">
          <div className="text-right text-white text-6xl font-light tracking-wider">
            {display}
          </div>
        </div>

        {/* Buttons */}
        <div className="p-4 bg-black grid grid-cols-4 gap-3">
          {/* Row 1 */}
          <button
            onClick={() => clear()}
            className="bg-gray-400 hover:bg-gray-300 text-black text-xl font-medium rounded-full h-16 transition-all active:scale-95"
          >
            C
          </button>
          <button
            onClick={() => performOperation(null)}
            className="bg-gray-400 hover:bg-gray-300 text-black text-xl font-medium rounded-full h-16 transition-all active:scale-95"
          >
            ±
          </button>
          <button
            onClick={() => inputPercent()}
            className="bg-gray-400 hover:bg-gray-300 text-black text-xl font-medium rounded-full h-16 transition-all active:scale-95"
          >
            %
          </button>
          <button
            onClick={() => performOperation("÷")}
            className="bg-orange-500 hover:bg-orange-400 text-white text-2xl font-medium rounded-full h-16 transition-all active:scale-95"
          >
            ÷
          </button>

          {/* Row 2 */}
          <button
            onClick={() => inputDigit("7")}
            className="bg-gray-700 hover:bg-gray-600 text-white text-2xl font-medium rounded-full h-16 transition-all active:scale-95"
          >
            7
          </button>
          <button
            onClick={() => inputDigit("8")}
            className="bg-gray-700 hover:bg-gray-600 text-white text-2xl font-medium rounded-full h-16 transition-all active:scale-95"
          >
            8
          </button>
          <button
            onClick={() => inputDigit("9")}
            className="bg-gray-700 hover:bg-gray-600 text-white text-2xl font-medium rounded-full h-16 transition-all active:scale-95"
          >
            9
          </button>
          <button
            onClick={() => performOperation("×")}
            className="bg-orange-500 hover:bg-orange-400 text-white text-2xl font-medium rounded-full h-16 transition-all active:scale-95"
          >
            ×
          </button>

          {/* Row 3 */}
          <button
            onClick={() => inputDigit("4")}
            className="bg-gray-700 hover:bg-gray-600 text-white text-2xl font-medium rounded-full h-16 transition-all active:scale-95"
          >
            4
          </button>
          <button
            onClick={() => inputDigit("5")}
            className="bg-gray-700 hover:bg-gray-600 text-white text-2xl font-medium rounded-full h-16 transition-all active:scale-95"
          >
            5
          </button>
          <button
            onClick={() => inputDigit("6")}
            className="bg-gray-700 hover:bg-gray-600 text-white text-2xl font-medium rounded-full h-16 transition-all active:scale-95"
          >
            6
          </button>
          <button
            onClick={() => performOperation("-")}
            className="bg-orange-500 hover:bg-orange-400 text-white text-2xl font-medium rounded-full h-16 transition-all active:scale-95"
          >
            −
          </button>

          {/* Row 4 */}
          <button
            onClick={() => inputDigit("1")}
            className="bg-gray-700 hover:bg-gray-600 text-white text-2xl font-medium rounded-full h-16 transition-all active:scale-95"
          >
            1
          </button>
          <button
            onClick={() => inputDigit("2")}
            className="bg-gray-700 hover:bg-gray-600 text-white text-2xl font-medium rounded-full h-16 transition-all active:scale-95"
          >
            2
          </button>
          <button
            onClick={() => inputDigit("3")}
            className="bg-gray-700 hover:bg-gray-600 text-white text-2xl font-medium rounded-full h-16 transition-all active:scale-95"
          >
            3
          </button>
          <button
            onClick={() => performOperation("+")}
            className="bg-orange-500 hover:bg-orange-400 text-white text-2xl font-medium rounded-full h-16 transition-all active:scale-95"
          >
            +
          </button>

          {/* Row 5 */}
          <button
            onClick={() => inputDigit("0")}
            className="bg-gray-700 hover:bg-gray-600 text-white text-2xl font-medium rounded-full h-16 col-span-2 transition-all active:scale-95"
          >
            0
          </button>
          <button
            onClick={() => inputDecimal()}
            className="bg-gray-700 hover:bg-gray-600 text-white text-2xl font-medium rounded-full h-16 transition-all active:scale-95"
          >
            .
          </button>
          <button
            onClick={handleEqual}
            className="bg-orange-500 hover:bg-orange-400 text-white text-2xl font-medium rounded-full h-16 transition-all active:scale-95"
          >
            =
          </button>
        </div>
      </div>
    </div>
  );
}
