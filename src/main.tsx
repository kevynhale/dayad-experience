import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./globals.css";
import { AccountProvider } from "@/context/AccountContext";

createRoot(document.getElementById("root")!).render(
  <AccountProvider>
    <div className="h-screen">
      <App />
    </div>
  </AccountProvider>
);