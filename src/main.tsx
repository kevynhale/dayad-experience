import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./globals.css";
import { AccountProvider } from "@/context/AccountContext";
import { UserProvider } from "@/context/UserContext";
import { BrowserRouter } from "react-router-dom";
import "./i18n"; // Import the i18n configuration

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AccountProvider>
        <UserProvider>
          <div className="h-screen">
            <App />
          </div>
        </UserProvider>
      </AccountProvider>
    </BrowserRouter>
  </React.StrictMode>
);