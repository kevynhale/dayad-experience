import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import "./globals.css";
import "./i18n";
import { Providers } from "./components/Providers";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Providers>
        <div className="h-screen">
          <App />
        </div>
      </Providers>
    </BrowserRouter>
  </React.StrictMode>
);