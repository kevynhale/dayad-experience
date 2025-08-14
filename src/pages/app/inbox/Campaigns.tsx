import React, { useState } from "react";
import { Plus, FileText, Search, ChevronDown, Calendar, MessageSquare, MoreVertical, Check, Inbox } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate, Routes, Route, Navigate, useParams, useLocation } from "react-router-dom";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { CampaignCreateHeader } from "@/components/CampaignCreateHeader";

// ... rest of the file unchanged ...

// --- CampaignCreateLayout: sticky footer in view, not window ---
function CampaignCreateLayout({
  children,
  footer,
}: {
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <div className="flex flex-col h-full min-h-0 w-full bg-white" style={{ minHeight: "calc(100vh - 46px)" }}>
      {/* Header area (empty, full width) */}
      <CampaignCreateHeader />
      <div className="flex-1 min-h-0 flex flex-col items-center">
        <div className="w-full max-w-3xl">{children}</div>
      </div>
      {footer}
    </div>
  );
}

// ... rest of the file unchanged ...