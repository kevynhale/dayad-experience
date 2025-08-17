import React, { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { X } from "lucide-react";
import { useUser } from "@/context/UserContext";
import { useAccount } from "@/context/AccountContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { AiSettings } from "@/components/workspace/AiSettings";

type UserSettingsModalProps = {
  open: boolean;
  onClose: () => void;
};

const NAV_OPTIONS = [
  { key: "profile", label: "User Profile" },
  { key: "ai", label: "Set up AI" },
];

export function UserSettingsModal({ open, onClose }: UserSettingsModalProps) {
  const [nav, setNav] = useState<"profile" | "ai">("profile");
  const { currentUser } = useUser();
  const { data } = useAccount();

  // Change password state (demo only, not functional)
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pwChanged, setPwChanged] = useState(false);

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo: just show a success message
    setPwChanged(true);
    setOldPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setTimeout(() => setPwChanged(false), 2000);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        className="max-w-5xl w-full p-0 overflow-hidden"
        style={{
          maxHeight: 'calc(100vh - 100px)',
          minHeight: 'calc(100vh - 100px)',
          minWidth: 'calc(100vw - 200px)',
          maxWidth: 'calc(100vw - 200px)',
          height: 'auto',
          width: 'auto',
        }}
      >
        <div className="flex flex-col h-full" style={{ maxHeight: 'calc(100vh - 100px)', minHeight: 'calc(100vh - 100px)' }}>
          {/* Header */}
          <div className="flex items-center justify-between px-8 pt-6 pb-4 border-b" style={{ position: 'sticky', top: 0, background: '#fff', zIndex: 10 }}>
            <h2 className="text-2xl font-bold">User Settings</h2>
            <button className="ml-2 p-1 rounded hover:bg-gray-100" aria-label="Close" onClick={onClose}>
              <X className="w-6 h-6 text-gray-500" />
            </button>
          </div>
          {/* Body: Side nav + content */}
          <div className="flex flex-1 min-h-0">
            {/* Side nav */}
            <aside className="w-64 border-r border-gray-200 flex-shrink-0 bg-gray-50">
              <nav className="flex flex-col gap-1 py-8">
                {NAV_OPTIONS.map(opt => (
                  <button
                    key={opt.key}
                    className={`w-full text-left px-6 py-3 rounded-md text-base font-medium transition ${
                      nav === opt.key
                        ? "bg-blue-600 text-white"
                        : "bg-transparent text-black hover:bg-gray-100"
                    }`}
                    style={{ minHeight: 44, fontWeight: 500 }}
                    onClick={() => setNav(opt.key as "profile" | "ai")}
                  >
                    {opt.label}
                  </button>
                ))}
              </nav>
            </aside>
            {/* Main content */}
            <main className="flex-1 min-w-0 px-12 py-10 overflow-y-auto">
              {nav === "profile" && (
                <div className="max-w-lg">
                  <h3 className="text-xl font-semibold mb-6">User Profile</h3>
                  <div className="mb-6">
                    <div className="mb-2">
                      <span className="text-sm text-gray-500">Email</span>
                      <div className="text-base font-medium text-black">{currentUser?.email || "—"}</div>
                    </div>
                    <div className="mb-2">
                      <span className="text-sm text-gray-500">Role</span>
                      <div className="text-base font-medium text-black">{currentUser?.role || "—"}</div>
                    </div>
                  </div>
                  <form onSubmit={handleChangePassword} className="space-y-4">
                    <h4 className="font-semibold mb-2">Change Password</h4>
                    <Input
                      type="password"
                      placeholder="Old password"
                      value={oldPassword}
                      onChange={e => setOldPassword(e.target.value)}
                      autoComplete="current-password"
                    />
                    <Input
                      type="password"
                      placeholder="New password"
                      value={newPassword}
                      onChange={e => setNewPassword(e.target.value)}
                      autoComplete="new-password"
                    />
                    <Input
                      type="password"
                      placeholder="Confirm new password"
                      value={confirmPassword}
                      onChange={e => setConfirmPassword(e.target.value)}
                      autoComplete="new-password"
                    />
                    <Button type="submit" className="w-full bg-black text-white hover:bg-gray-900">Change Password</Button>
                    {pwChanged && <div className="text-green-600 text-sm mt-2">Password changed (demo only)</div>}
                  </form>
                </div>
              )}
              {nav === "ai" && (
                <div className="max-w-lg">
                  <h3 className="text-xl font-semibold mb-6">Set up AI</h3>
                  <AiSettings onStatusChange={() => {}} />
                </div>
              )}
            </main>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}