import { useState } from "react";

function ColorToggle() {
  const [isRed, setIsRed] = useState(true);

  const boxStyle = {
    width: "200px",
    height: "100px",
    color: "white",
    backgroundColor: isRed ? "red" : "blue",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "10px"
  };

  return (
    <div>
      <div style={boxStyle}>
        Color Toggle Box
      </div>

      <button onClick={() => setIsRed(!isRed)}>
        Toggle Color
      </button>
    </div>
  );
}

export default ColorToggle;
