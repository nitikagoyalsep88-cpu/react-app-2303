import { useState } from "react";

const useToggle = (initialValue = false) => {
  const [value, setValue] = useState(initialValue);

   const toggle = (newValue) => {
    if (typeof newValue === "boolean") {
      setValue(newValue); // set custom value
    } else {
      setValue((prev) => !prev); // toggle
    }
  };

  return {value, toggle };
};

export default useToggle;