import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

// CSS imports
import "bootstrap/dist/css/bootstrap.min.css";   // Bootstrap core
import "bootstrap-icons/font/bootstrap-icons.css"; // Bootstrap icons
import "./assets/css/templatemo-first-portfolio-style.css"; 
import "./assets/css/magnific-popup.css";

import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <StrictMode>
      <App />
    </StrictMode>
  </BrowserRouter>
); 
