import { createContext, useState } from "react";

export const StoreContext = createContext(null);

export const StoreContextProvider = (props) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState({});

  const contextValue = {
    isAuthenticated,
    setIsAuthenticated,
    user,
    setUser,
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};
