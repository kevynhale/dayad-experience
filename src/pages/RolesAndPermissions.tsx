import React, { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
  DialogOverlay,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useNavigate, useLocation, Routes, Route } from "react-router-dom";
import { Plus, SlidersHorizontal, Info } from "lucide-react";
import { RightPanel } from "@/components/RightPanel";
import { INITIAL_ROLES_WITH_COUNTS } from "@/data/initialModel";
import RoleDetail from "./RoleDetail";
import { useAccount } from "@/context/AccountContext";

// ... (rest of the file unchanged, see previous version for full code) ...

// --- Main Export: Handles routing for roles detail ---
export default function RolesAndPermissions(props: { sideNavExpanded?: boolean }) {
  // Use react-router-dom's Routes/Route to handle /people/roles/:roleName
  // Only match :roleName if it's not "permissions"
  return (
    <Routes>
      <Route path="/" element={<RolesAndPermissionsMain {...props} />} />
      <Route path="permissions" element={<RolesAndPermissionsMain {...props} />} />
      <Route path=":roleName" element={<RoleDetail />} />
      {/* Permissions tab is handled in the main page */}
    </Routes>
  );
}