import { useState } from "react";
import "./App.css";

export default function App() {
  const [pin, setPin] = useState("1234567890"); // Default PIN
  const [input, setInput] = useState("");
  const [display, setDisplay] = useState("INPUT CODE");
  const [mode, setMode] = useState("normal"); 
  // modes: normal, verify, newpin

  const handleNumber = (num) => {
    const newInput = input + num;
      setInput(newInput);
      setDisplay(newInput); 
  };

  const handleEnter = () => {
    if (mode === "normal") {
      if (input === pin) {
        setDisplay("OPEN");
      } else {
        setDisplay("LOCKED");
      }
      setInput("");
    }

    else if (mode === "verify") {
      if (input === pin) {
        setDisplay("ENTER NEW CODE");
        setMode("newpin");
      } else {
        setDisplay("INVALID CODE");
      }
      setInput("");
    }

    else if (mode === "newpin") {
      if (input.length >= 8) {
        setPin(input);
        setDisplay("CHANGE CODE SUCCESSFUL");
        setMode("normal");
      } else {
        setDisplay("CODE SHOULD BE 8 DIGITS");
      }
      setInput("");
    }
  };

  const handleReset = () => {
    setInput("");
    setDisplay("INPUT CODE");
    setMode("normal");
  };

  const handlePinChange = () => {
    setInput("");
    setDisplay("ENTER CURRENT CODE");
    setMode("verify");
  };

  const handleName = () => {
    setDisplay("NASH T. GUTIERREZ"); // Change to your full name
  };

  const handleSubj = () => {
    setDisplay("CPEITEL3");
  };

  return (
    <div className="container">
      <div className="display">{display}</div>

      <div className="keypad">
        {[7,8,9,4,5,6,1,2,3].map((num) => (
          <button key={num} onClick={() => handleNumber(num)}>
            {num}
          </button>
        ))}

        <button onClick={handleReset}>RESET</button>
        <button onClick={() => handleNumber(0)}>0</button>
        <button onClick={handleEnter}>ENTER</button>

        <button onClick={handleName}>NAME</button>
        <button onClick={handleSubj}>SUBJ</button>
        <button onClick={handlePinChange}>PIN</button>
      </div>
    </div>
  );
}