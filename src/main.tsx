import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./globals.css";
import "./i18n"; // Import the i18n configuration

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <div className="h-screen">
      <App />
    </div>
  </React.StrictMode>
);