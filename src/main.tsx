import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./globals.css";
import { AccountProvider } from "@/context/AccountContext";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter basename="/admin">
    <AccountProvider>
      <div className="h-screen">
        <App />
      </div>
    </AccountProvider>
  </BrowserRouter>
);