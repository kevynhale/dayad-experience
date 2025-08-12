import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import People from "./pages/People";
import Products from "./pages/Products";
import PhoneSystemOrders from "./pages/PhoneSystemOrders";
import SystemHealth from "./pages/SystemHealth";
import Reports from "./pages/Reports";
import Activity from "./pages/Activity";
import Integrations from "./pages/Integrations";
import Network from "./pages/Network";
import Addons from "./pages/Addons";
import Inbox from "./pages/Inbox";
import DigitalWorkforce from "./pages/DigitalWorkforce";
import Devices from "./pages/Devices";
import Locations from "./pages/Locations";
import PhoneSystem from "./pages/PhoneSystem";
import JiveBilling from "./pages/JiveBilling";
import Settings from "./pages/Settings";
import { SideNav } from "@/components/SideNav";
import { TopBar } from "@/components/TopBar";
import { TertiaryMenu } from "@/components/TertiaryMenu";
import { HomeTertiaryMenu } from "@/components/HomeTertiaryMenu";
import { RightPanel } from "@/components/RightPanel";
import React, { useState } from "react";
import { X, Monitor } from "lucide-react";
import DialPlanEditor from "./pages/PhoneSystem/DialPlanEditor";
import AppBlank from "./pages/AppBlank";

type PanelMode = "table" | "setup" | "cart" | "notifications" | "help" | "gopilot" | null;

const PANEL_WIDTH = 340;
const NAVBAR_HEIGHT = 56; // px, matches TopBar h-14

// ...rest of the file unchanged...

function Layout() {
  // ...existing code...
  // (The Layout function code remains unchanged)
  // ...existing code...
}

// ...rest of the file unchanged...

// If you have a top-level App function, export it as default:
const App = Layout;
export default App;