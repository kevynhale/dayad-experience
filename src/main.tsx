import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./globals.css";
import "./i18n"; // Import the i18n configuration
import ErrorBoundary from "./components/ErrorBoundary";
import { LoadingProvider } from "./context/LoadingContext";
// Removed: import { GlobalLoadingSpinner } from "./components/GlobalLoadingSpinner";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <LoadingProvider>
        <div className="h-screen">
          <App />
          {/* Removed: <GlobalLoadingSpinner /> */}
        </div>
      </LoadingProvider>
    </ErrorBoundary>
  </React.StrictMode>
);