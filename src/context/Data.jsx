import { createContext, useReducer } from "react";

// @ts-ignore
const Data = createContext();
const initialData = {theme: localStorage.getItem("theme") === null ? "light" : localStorage.getItem("theme")};
const reducer = (state, action) => {
  switch (action.type) {
    case "CHANGE_THEME":
      return {...state, theme: action.newValue}  
    default:
      return state;
  }
};

export function DataProvider({ children }) {
  const [firstState, dispatch] = useReducer(reducer, initialData);

  const changeTheme = (newTheme) => {
    localStorage.setItem("theme", newTheme);
    dispatch({ type: "CHANGE_THEME", newValue: newTheme });
  };

  return (
    <Data.Provider value={{ ...firstState, changeTheme }}>
      {children}
    </Data.Provider>
  );
}

export default Data;