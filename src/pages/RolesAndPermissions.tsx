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
import { useNavigate, useLocation } from "react-router-dom";
import { Plus, SlidersHorizontal, Info } from "lucide-react";
import { RightPanel } from "@/components/RightPanel";

// Minimal AddRoleModal implementation
function AddRoleModal({
  open,
  onOpenChange,
  onCreate,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (roleName: string) => void;
}) {
  const [roleName, setRoleName] = useState("");
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogOverlay />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create Role</DialogTitle>
        </DialogHeader>
        <Input
          placeholder="Role name"
          value={roleName}
          onChange={e => setRoleName(e.target.value)}
        />
        <DialogFooter>
          <DialogClose asChild>
            <button
              className="bg-blue-600 text-white px-4 py-2 rounded"
              onClick={() => {
                if (roleName.trim()) {
                  onCreate(roleName.trim());
                  setRoleName("");
                  onOpenChange(false);
                }
              }}
            >
              Create
            </button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default function RolesAndPermissions({
  sideNavExpanded = true,
}: {
  sideNavExpanded?: boolean;
}) {
  // Add missing state and handler
  const [addRoleOpen, setAddRoleOpen] = useState(false);
  const handleAddRole = (roleName: string) => {
    // You can implement role creation logic here
    // For now, just log to console
    // eslint-disable-next-line no-console
    console.log("Role created:", roleName);
  };

  // Add missing panelOpen state and tablePanelProps
  const [panelOpen, setPanelOpen] = useState(false);
  const PANEL_WIDTH = 340;
  const tablePanelProps = {};

  // Add missing tab state for Tabs
  const [tab, setTab] = useState<"roles" | "permissions">("roles");
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-0 min-w-0 h-full bg-white dark:bg-[#23272c] relative">
      <AddRoleModal open={addRoleOpen} onOpenChange={setAddRoleOpen} onCreate={handleAddRole} />
      <div className="flex flex-1 min-h-0 min-w-0 h-full relative" style={{ position: "relative" }}>
        {/* Main content area */}
        <div
          className="flex flex-col flex-1 min-h-0 min-w-0 h-full"
          style={{
            marginRight: panelOpen ? PANEL_WIDTH : 0,
            transition: "margin-right 0.3s cubic-bezier(.4,1,.4,1)",
          }}
        >
          {/* Page header and actions */}
          <div className="flex flex-col gap-0 px-6 pt-8 pb-2 bg-white dark:bg-[#23272c] z-10" style={{ maxWidth: "100vw" }}>
            <div className="flex items-center justify-between mb-0 gap-4 flex-wrap max-w-full">
              <h1 className="text-3xl font-bold text-black dark:text-white">Roles &amp; permissions</h1>
              <button
                className="bg-black dark:bg-white text-white dark:text-black rounded px-4 py-2 text-base font-medium hover:bg-gray-900 dark:hover:bg-gray-200 transition flex items-center gap-2"
                type="button"
                onClick={() => setAddRoleOpen(true)}
              >
                <Plus className="w-5 h-5" />
                Create role
              </button>
            </div>
            {/* 40px space below title before tabs */}
            <div className="mt-10" />
            {/* Tabs and "Learn more" link row */}
            <div className="flex items-end justify-between mb-0 w-full">
              <Tabs
                value={tab}
                onValueChange={(v) => {
                  setTab(v as "roles" | "permissions");
                  if (v === "roles") navigate("/people/roles");
                  else navigate("/people/roles/permissions");
                }}
                className="w-full"
              >
                <div className="flex-1 flex items-end">
                  <TabsList
                    className="flex items-end bg-transparent px-0 mb-0 border-0 rounded-none"
                    style={{
                      boxShadow: "none",
                      borderRadius: 0,
                      paddingLeft: 0,
                      justifyContent: "flex-start",
                      gap: 0,
                      minHeight: 0,
                      marginBottom: 0,
                    }}
                  >
                    <TabsTrigger
                      value="roles"
                      className={`text-base font-medium px-0 py-3 mr-8 border-b-2 ${
                        tab === "roles"
                          ? "border-b-2 border-[#316be8] text-black dark:text-white"
                          : "border-b-2 border-transparent text-gray-500 dark:text-gray-400"
                      }`}
                      style={{
                        background: "transparent",
                        boxShadow: "none",
                        borderRadius: 0,
                        minWidth: 0,
                        transition: "color 0.15s",
                        zIndex: 10,
                      }}
                    >
                      User roles
                    </TabsTrigger>
                    <TabsTrigger
                      value="permissions"
                      className={`text-base font-medium px-0 py-3 border-b-2 ${
                        tab === "permissions"
                          ? "border-b-2 border-[#316be8] text-black dark:text-white"
                          : "border-b-2 border-transparent text-gray-500 dark:text-gray-400"
                      }`}
                      style={{
                        background: "transparent",
                        boxShadow: "none",
                        borderRadius: 0,
                        minWidth: 0,
                        transition: "color 0.15s",
                        zIndex: 10,
                      }}
                    >
                      Permissions
                    </TabsTrigger>
                  </TabsList>
                  {/* Learn more link right-aligned */}
                  <div className="flex-1" />
                  <a
                    href="#"
                    className="text-blue-700 dark:text-blue-400 text-base font-medium hover:underline flex items-center gap-1 mb-2"
                    style={{ whiteSpace: "nowrap" }}
                  >
                    Learn more about roles &amp; permissions
                    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" className="inline ml-1">
                      <path d="M18 13v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" stroke="#316be8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <polyline points="15 3 21 3 21 9" stroke="#316be8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <line x1="10" y1="14" x2="21" y2="3" stroke="#316be8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </a>
                </div>
              </Tabs>
            </div>
            {/* Divider line under the tab row, flush with tab underline */}
            <div
              style={{
                width: "100%",
                height: 1,
                background: "var(--tw-border-opacity,1) #e5e7eb",
                margin: 0,
                padding: 0,
              }}
            />
          </div>
          {/* Tabs content */}
          <Tabs
            value={tab}
            onValueChange={(v) => {
              setTab(v as "roles" | "permissions");
              if (v === "roles") navigate("/people/roles");
              else navigate("/people/roles/permissions");
            }}
            className="w-full flex-1"
          >
            <TabsContent value="roles" className="pt-8 flex-1 flex flex-col">
              <div className="flex flex-col items-center justify-center flex-1 h-full">
                <h2 className="text-2xl font-semibold mb-2">User Roles</h2>
                <p className="text-gray-600">This is a placeholder for the User Roles tab content.</p>
              </div>
            </TabsContent>
            <TabsContent value="permissions" className="pt-8 flex-1 flex flex-col">
              <div className="flex flex-col items-center justify-center flex-1 h-full">
                <h2 className="text-2xl font-semibold mb-2">Permissions</h2>
                <p className="text-gray-600">This is a placeholder for the Permissions tab content.</p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
        {/* RightPanel as sibling, absolutely positioned for full height */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            height: "100%",
            width: PANEL_WIDTH,
            minWidth: PANEL_WIDTH,
            maxWidth: PANEL_WIDTH,
            zIndex: 30,
            pointerEvents: panelOpen ? "auto" : "none",
            transition: "transform 0.3s cubic-bezier(.4,1,.4,1)",
            transform: panelOpen ? "translateX(0)" : `translateX(${PANEL_WIDTH}px)`,
            display: "flex",
          }}
        >
          <RightPanel
            type={panelOpen ? "table" : null}
            open={panelOpen}
            onClose={() => setPanelOpen(false)}
            tablePanelProps={tablePanelProps}
          />
        </div>
      </div>
    </div>
  );
}