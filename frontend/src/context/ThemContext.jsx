import { useState, createContext } from "react";

export const ThemContext = createContext(null);

const ThemContextProvider = (props) => {
  const [them, setTheme] = useState("light");
  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const contextValue = {
    them,
    toggleTheme,
  };
  return (
    <>
      <ThemContext.Provider value={contextValue}>
        {props.children}
      </ThemContext.Provider>
    </>
  );
};

export default ThemContextProvider;
