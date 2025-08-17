import React, { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { X } from "lucide-react";
import { SharedTable, ColumnDef } from "@/components/workspace/SharedTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useUser } from "@/context/UserContext";
import { IntegrationDetailPanel } from "./IntegrationDetailPanel";

const INTEGRATIONS = [
  {
    id: "ai-provider",
    name: "Custom AI Provider",
    description: "Connect your own OpenAI or Azure OpenAI API for workspace features.",
    status: "Connected",
    logo: (
      <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-purple-100 text-purple-700 font-bold text-lg">
        AI
      </span>
    ),
  },
  {
    id: "outlook",
    name: "Outlook",
    description: "Sync your Outlook calendar and contacts.",
    status: "Not connected",
    logo: (
      <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-blue-100 text-blue-700 font-bold text-lg">
        O
      </span>
    ),
  },
];

const integrationsColumns: ColumnDef<typeof INTEGRATIONS[0]>[] = [
  {
    accessorKey: "name",
    header: "Name",
    cell: row => (
      <div className="flex items-center gap-3">
        {row.logo}
        <div>
          <div className="font-semibold">{row.name}</div>
          <div className="text-xs text-gray-500">{row.description}</div>
        </div>
      </div>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: row => (
      <span className={`text-xs font-semibold ${row.status === "Connected" ? "text-green-700" : "text-gray-500"}`}>
        {row.status}
      </span>
    ),
  },
];

type UserSettingsModalProps = {
  open: boolean;
  onClose: () => void;
};

export function UserSettingsModal({ open, onClose }: UserSettingsModalProps) {
  const [tab, setTab] = useState<"profile" | "integrations">("profile");
  const { currentUser } = useUser();
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [passwordChanged, setPasswordChanged] = useState(false);

  // Integration detail panel state
  const [integrationDetail, setIntegrationDetail] = useState<null | typeof INTEGRATIONS[0]>(null);

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (password && password === password2) {
      setPasswordChanged(true);
      setPassword("");
      setPassword2("");
      setTimeout(() => setPasswordChanged(false), 2000);
    }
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
          <div className="flex flex-1 min-h-0">
            {/* Side nav */}
            <aside className="w-64 border-r border-gray-200 flex-shrink-0 bg-gray-50">
              <nav className="flex flex-col gap-1 py-8">
                <button
                  className={`text-left px-8 py-3 text-base font-medium rounded transition-colors ${
                    tab === "profile"
                      ? "bg-white text-black"
                      : "bg-transparent text-gray-700 hover:bg-gray-100"
                  }`}
                  onClick={() => {
                    setTab("profile");
                    setIntegrationDetail(null);
                  }}
                >
                  User Profile
                </button>
                <button
                  className={`text-left px-8 py-3 text-base font-medium rounded transition-colors ${
                    tab === "integrations"
                      ? "bg-white text-black"
                      : "bg-transparent text-gray-700 hover:bg-gray-100"
                  }`}
                  onClick={() => {
                    setTab("integrations");
                    setIntegrationDetail(null);
                  }}
                >
                  Integrations
                </button>
              </nav>
            </aside>
            {/* Main content */}
            <main className="flex-1 min-w-0 p-10 overflow-y-auto">
              {tab === "profile" && (
                <div className="max-w-lg">
                  <h3 className="text-xl font-semibold mb-6">Account Information</h3>
                  <div className="mb-6">
                    <div className="mb-2">
                      <span className="text-sm text-gray-500">Email</span>
                      <div className="text-base font-medium text-black">{currentUser?.email || "user@example.com"}</div>
                    </div>
                    <div className="mb-2">
                      <span className="text-sm text-gray-500">Role</span>
                      <div className="text-base font-medium text-black">{currentUser?.role || "User"}</div>
                    </div>
                  </div>
                  <form onSubmit={handlePasswordChange} className="space-y-4">
                    <h4 className="text-lg font-semibold mb-2">Change Password</h4>
                    <div>
                      <label className="block text-sm font-medium mb-1" htmlFor="password">New Password</label>
                      <Input
                        id="password"
                        type="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        autoComplete="new-password"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1" htmlFor="password2">Confirm Password</label>
                      <Input
                        id="password2"
                        type="password"
                        value={password2}
                        onChange={e => setPassword2(e.target.value)}
                        autoComplete="new-password"
                        required
                      />
                    </div>
                    <Button type="submit" disabled={!password || password !== password2}>Change Password</Button>
                    {password && password2 && password !== password2 && (
                      <div className="text-sm text-red-600">Passwords do not match.</div>
                    )}
                    {passwordChanged && (
                      <div className="text-sm text-green-600">Password changed successfully!</div>
                    )}
                  </form>
                </div>
              )}
              {tab === "integrations" && (
                integrationDetail ? (
                  <IntegrationDetailPanel
                    integration={integrationDetail}
                    onBack={() => setIntegrationDetail(null)}
                  />
                ) : (
                  <div>
                    <h3 className="text-xl font-semibold mb-6">Integrations</h3>
                    <SharedTable
                      data={INTEGRATIONS}
                      columns={integrationsColumns}
                      renderCard={row => (
                        <div
                          className="flex items-center gap-4 p-4 cursor-pointer hover:bg-gray-50 rounded-lg"
                          onClick={() => setIntegrationDetail(row)}
                        >
                          {row.logo}
                          <div>
                            <div className="font-semibold">{row.name}</div>
                            <div className="text-xs text-gray-500">{row.description}</div>
                            <div className="mt-2 text-xs font-semibold">
                              <span className={row.status === "Connected" ? "text-green-700" : "text-gray-500"}>
                                {row.status}
                              </span>
                            </div>
                          </div>
                        </div>
                      )}
                      hideHeader
                      hidePagination
                      hideSearch
                      hideActions
                    />
                  </div>
                )
              )}
            </main>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}