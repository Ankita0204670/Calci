import React, { useState } from "react";
import Button from "./Button";

function Container() {
  const [display, setDisplay] = useState("");

  const handleButtonClick = (value) => {
    if (value === "C") {
      setDisplay("");
      return;
    }

    if (value === "=") {
      try {
        const sanitized = display.replace(/[^0-9.+\-*/() ]/g, "");
        if (!sanitized) {
          setDisplay("");
          return;
        }
        // eslint-disable-next-line no-new-func
        const result = Function(`return ${sanitized}`)();
        setDisplay(String(result));
      } catch (error) {
        setDisplay("Error");
      }
      return;
    }

    setDisplay((current) => {
      if (current === "Error") {
        return value;
      }
      return current + value;
    });
  };

  return (
    <div className="container">
      <div className="calculator">
        <input type="text" className="display" value={display} readOnly />

        <div className="buttons">
          <Button value="C" onClick={() => handleButtonClick("C")} />
          <Button value="1" onClick={() => handleButtonClick("1")} />
          <Button value="2" onClick={() => handleButtonClick("2")} />

          <Button value="+" onClick={() => handleButtonClick("+")} />
          <Button value="3" onClick={() => handleButtonClick("3")} />
          <Button value="4" onClick={() => handleButtonClick("4")} />

          <Button value="-" onClick={() => handleButtonClick("-")} />
          <Button value="5" onClick={() => handleButtonClick("5")} />
          <Button value="6" onClick={() => handleButtonClick("6")} />

          <Button value="*" onClick={() => handleButtonClick("*")} />
          <Button value="7" onClick={() => handleButtonClick("7")} />
          <Button value="8" onClick={() => handleButtonClick("8")} />

          <Button value="/" onClick={() => handleButtonClick("/")} />
          <Button value="=" onClick={() => handleButtonClick("=")} />
          <Button value="9" onClick={() => handleButtonClick("9")} />

          <Button value="0" className="zero" onClick={() => handleButtonClick("0")} />
          <Button value="." className="zero" onClick={() => handleButtonClick(".")} />
        </div>
      </div>
    </div>
  );
}

export default Container;