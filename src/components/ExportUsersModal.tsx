import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Info } from "lucide-react";
import { Button } from "@/components/ui/button";

type ExportUsersModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function ExportUsersModal({ open, onOpenChange }: ExportUsersModalProps) {
  const [tab, setTab] = useState<"status" | "extension">("status");
  const [statusFormat, setStatusFormat] = useState<"xls" | "html">("xls");
  const [extensionFormat, setExtensionFormat] = useState<"csv">("csv");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md w-full p-0">
        <DialogHeader className="px-6 pt-6 pb-2">
          <DialogTitle>Export all users</DialogTitle>
        </DialogHeader>
        <Tabs value={tab} onValueChange={v => setTab(v as "status" | "extension")}>
          <TabsList className="flex px-6 border-b border-gray-200 bg-transparent rounded-none">
            <TabsTrigger
              value="status"
              className={`flex-1 text-base font-medium px-0 py-2 border-b-2 rounded-none ${
                tab === "status" ? "border-[#316be8] text-[#316be8] bg-transparent" : "border-transparent text-gray-700"
              }`}
              style={{ minWidth: 0 }}
            >
              User status export
            </TabsTrigger>
            <TabsTrigger
              value="extension"
              className={`flex-1 text-base font-medium px-0 py-2 border-b-2 rounded-none ${
                tab === "extension" ? "border-[#316be8] text-[#316be8] bg-transparent" : "border-transparent text-gray-700"
              }`}
              style={{ minWidth: 0 }}
            >
              User extension export
            </TabsTrigger>
          </TabsList>
          <div className="px-6 py-6">
            <TabsContent value="status">
              <div className="mb-4 text-gray-900">
                Export all current users in a single file for external use. Select desired export format.
              </div>
              <div className="mb-6 flex items-start gap-3">
                <span className="mt-1">
                  <Info className="w-5 h-5 text-blue-500" />
                </span>
                <div className="text-sm text-gray-700 bg-gray-50 border border-gray-200 rounded p-3 flex-1">
                  All user columns are included in export.
                </div>
              </div>
              <div className="mb-2 text-sm font-medium text-gray-900">File format</div>
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="status-format"
                    checked={statusFormat === "xls"}
                    onChange={() => setStatusFormat("xls")}
                  />
                  <span>Excel</span>
                  <span className="ml-1 px-2 py-0.5 text-xs bg-gray-200 rounded font-mono text-gray-700">.xls</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="status-format"
                    checked={statusFormat === "html"}
                    onChange={() => setStatusFormat("html")}
                  />
                  <span>HTML</span>
                  <span className="ml-1 px-2 py-0.5 text-xs bg-gray-200 rounded font-mono text-gray-700">.html</span>
                </label>
              </div>
            </TabsContent>
            <TabsContent value="extension">
              <div className="mb-4 text-gray-900">
                Export all current users in a single file for external use.
              </div>
              <div className="mb-6 flex items-start gap-3">
                <span className="mt-1">
                  <Info className="w-5 h-5 text-blue-500" />
                </span>
                <div className="text-sm text-gray-700 bg-gray-50 border border-gray-200 rounded p-3 flex-1">
                  Export will include user phone settings such as extension, dialable username, and dialable password.
                </div>
              </div>
              <div className="mb-2 text-sm font-medium text-gray-900">File format</div>
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="extension-format"
                    checked={extensionFormat === "csv"}
                    onChange={() => setExtensionFormat("csv")}
                  />
                  <span>CSV</span>
                  <span className="ml-1 px-2 py-0.5 text-xs bg-gray-200 rounded font-mono text-gray-700">.csv</span>
                </label>
              </div>
            </TabsContent>
          </div>
        </Tabs>
        <div className="flex justify-end gap-2 px-6 pb-6 pt-2 border-t border-gray-200">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={() => onOpenChange(false)} className="bg-black text-white hover:bg-gray-900">
            Export users
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}