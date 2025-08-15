import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./globals.css";
import { AccountProvider } from "@/context/AccountContext";
import { BrowserRouter } from "react-router-dom";
import "./i18n"; // Import the i18n configuration

createRoot(document.getElementById("root")!).render(
  <React.Suspense fallback="Loading...">
    <BrowserRouter>
      <AccountProvider>
        <div className="h-screen">
          <App />
        </div>
      </AccountProvider>
    </BrowserRouter>
  </React.Suspense>
);