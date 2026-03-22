import React from "react";
import useToggle from "./assets/useToggle";

const App = () => {
  const { value, toggle } = useToggle();

  return (
    <div>
      <p>{value ? "ON" : "OFF"}</p>
      <button onClick={toggle}>
        Toggle
      </button>
    </div>
  );
};

export default App;