import { createContext, useEffect, useState } from "react";

export const ThemeContext = createContext(); //createContext diyerekten uygulamaya global olarak erişilebilecek bir değişken tanımlanır

export function ThemeContextProvider({ children }) {
  const storedTheme = localStorage.getItem("theme");
  const initialTheme = storedTheme ? JSON.parse(storedTheme) : "light";
  const [theme, setTheme] = useState(initialTheme);

  useEffect(() => {
    localStorage.setItem("theme", JSON.stringify(theme));
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme: theme, setTheme: setTheme }}>
      {/*bu tarz ddurumlarda {{theme,setTheme}} yazmakta yeterlidir  */}
      {children}
    </ThemeContext.Provider>
  );
}
