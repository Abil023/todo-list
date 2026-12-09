import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";
import "./index.css";

// Démarrer React dans l'élément HTML root.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Activer la navigation entre les pages. */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);