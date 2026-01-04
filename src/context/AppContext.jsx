import { createContext } from "react";

import { dentists } from "../assets/assets";

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {
  const value = {
    dentists,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContextProvider;  