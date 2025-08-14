import React, { useState } from "react";
import { Plus, FileText, Search, ChevronDown, Calendar, MessageSquare, MoreVertical, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate, Routes, Route } from "react-router-dom";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import CampaignCreateFlow from "./CampaignCreateFlow";

// ... rest of the file unchanged ...

export default function CampaignsPage() {
  // ...existing code...
  const [showCreate, setShowCreate] = useState(false);

  // ...existing code...

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div
            className="flex flex-col min-h-0 h-full w-full bg-white"
            style={{
              maxHeight: `calc(100vh - ${TOPBAR_HEIGHT}px)`,
              height: `calc(100vh - ${TOPBAR_HEIGHT}px)`,
            }}
          >
            {/* ...existing campaigns list code... */}
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                className="border-gray-300 text-black font-medium px-4 py-2 text-base rounded"
                onClick={() => setShowCreate(true)}
              >
                Create template
              </Button>
              <button
                type="button"
                className="flex items-center gap-2 px-4 py-2 text-base font-semibold border"
                style={{
                  borderColor: GREEN,
                  color: GREEN,
                  background: "#fff",
                  borderRadius: 6,
                  fontWeight: 600,
                }}
                onClick={() => setShowCreate(true)}
              >
                <Plus className="w-5 h-5" style={{ color: GREEN }} />
                Create campaign
              </button>
            </div>
            {/* ...rest of campaigns list code... */}
          </div>
        }
      />
      <Route path="create" element={<CampaignCreateFlow />} />
    </Routes>
  );
}