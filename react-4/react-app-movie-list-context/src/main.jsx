import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import App from "./App";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./index.css";
import { ThemeContextProvider } from "./contexts/ThemeContext";
import UserContextProivder from "./contexts/UserContext";

//react redux/redux toolkit konularını araştır
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeContextProvider>
      <UserContextProivder>
        <App />
      </UserContextProivder>
    </ThemeContextProvider>
  </StrictMode>
);
