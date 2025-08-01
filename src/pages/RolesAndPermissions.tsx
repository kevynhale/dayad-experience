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

// ... (rest of the file unchanged above)

function AddRoleModal({
  open,
  onOpenChange,
  onCreate,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onCreate: (name: string, permissions: string[]) => void;
}) {
  const [roleName, setRoleName] = useState("");
  const [enabled, setEnabled] = useState<Record<string, boolean>>({});

  // Helper to render permission tree with toggles
  function renderPermissionToggles(perms: any[], depth = 0) {
    return perms.map((perm) => {
      const hasChildren = Array.isArray(perm.children) && perm.children.length > 0;
      const toggleId = perm.key;
      return (
        <div
          key={toggleId}
          className="pb-4"
          style={{
            marginLeft: depth * 24,
            borderLeft: depth > 0 ? "2px solid #f3f4f6" : undefined,
            paddingLeft: depth > 0 ? 12 : 0,
          }}
        >
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <div className="flex items-center gap-1">
                <span className={`text-base font-medium text-black`}>
                  {perm.label}
                </span>
                {perm.info && (
                  <Info className="w-4 h-4 text-gray-400 ml-1" />
                )}
              </div>
              {perm.description && (
                <div className="text-xs text-gray-500 font-normal mt-0.5">
                  {perm.description}
                </div>
              )}
            </div>
            <Switch
              checked={!!enabled[toggleId]}
              onCheckedChange={(v) =>
                setEnabled((prev) => ({ ...prev, [toggleId]: v }))
              }
              aria-label={`Enable ${perm.label}`}
            />
          </div>
          {hasChildren && (
            <div className="mt-2">
              {renderPermissionToggles(perm.children, depth + 1)}
            </div>
          )}
        </div>
      );
    });
  }

  function handleCancel() {
    setRoleName("");
    setEnabled({});
    onOpenChange(false);
  }

  function handleCreate() {
    const selectedPermissions = getAllEnabledKeys(PERMISSIONS, enabled);
    onCreate(roleName.trim(), selectedPermissions);
    setRoleName("");
    setEnabled({});
    onOpenChange(false);
  }

  if (!open) return null;

  return (
    <>
      {/* Custom overlay: darker, no blur, only when open */}
      <div
        className="fixed inset-0 z-50"
        style={{
          background: "rgba(60, 60, 60, 0.32)",
        }}
        onClick={() => onOpenChange(false)}
      />
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-lg w-full">
          <DialogHeader>
            <DialogTitle>Add role</DialogTitle>
          </DialogHeader>
          <div className="mt-2">
            <label className="block text-sm font-medium text-black mb-1" htmlFor="role-name">
              Name
            </label>
            <Input
              id="role-name"
              placeholder="Enter a role name"
              value={roleName}
              onChange={e => setRoleName(e.target.value)}
              className="mb-4"
              autoFocus
            />
          </div>
          <div className="overflow-y-auto max-h-[55vh] pr-1">
            {renderPermissionToggles(PERMISSIONS)}
          </div>
          <DialogFooter className="mt-4 flex justify-end gap-2">
            <DialogClose asChild>
              <button
                type="button"
                className="px-4 py-2 rounded border border-gray-300 bg-white text-black font-medium hover:bg-gray-100"
                onClick={handleCancel}
              >
                Cancel
              </button>
            </DialogClose>
            <button
              type="button"
              className={`px-4 py-2 rounded bg-black text-white font-medium ${roleName.trim() ? "hover:bg-gray-900" : "opacity-50 cursor-not-allowed"}`}
              disabled={!roleName.trim()}
              onClick={handleCreate}
            >
              Create role
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

// ... (rest of the file unchanged below)
export default function RolesAndPermissions({
  sideNavExpanded = true,
}: {
  sideNavExpanded?: boolean;
}) {
  // ... unchanged
}