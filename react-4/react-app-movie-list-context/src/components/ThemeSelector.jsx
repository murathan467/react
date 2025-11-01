import { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext";

export default function ThemeSelector() {
  const { theme, setTheme } = useContext(ThemeContext);
  const textColor = theme === "dark" ? "light" : "dark";
  return (
    <div className="theme-selector pointer">
      <button
        className={`btn btn-outline-${textColor}`}
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      >
        <i className=" bi bi-moon-stars-fill"></i>
      </button>
    </div>
  );
}
