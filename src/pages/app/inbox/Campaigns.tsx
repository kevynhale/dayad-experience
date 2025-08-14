import React, { useState } from "react";
import { Plus, FileText, Search, ChevronDown, Calendar, MessageSquare, MoreVertical, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate, Routes, Route, Navigate, useParams } from "react-router-dom";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { CampaignsProvider, useCampaigns, Campaign } from "./campaignsContext";

// ... rest of the file is unchanged, but remove the CampaignsContext and INITIAL_CAMPAIGNS definitions ...

// (The rest of the file is exactly as in the previous version, but now uses useCampaigns and CampaignsProvider from campaignsContext.tsx)
const statusOptions = [
  "Any",
  "Sent",
  "Sending",
  "Scheduled",
  "Paused",
  "Draft",
  "Canceled",
];
const fromOptions = ["All numbers", "+1 438 700 6367"];
const GREEN = "#1b8756";
const TOPBAR_HEIGHT = 46;

function groupCampaignsByMonth(campaigns: Campaign[]) {
  const groups: Record<string, Campaign[]> = {};
  for (const c of campaigns) {
    const key = c.date.toLocaleString("default", { month: "long", year: "numeric" });
    if (!groups[key]) groups[key] = [];
    groups[key].push(c);
  }
  return Object.entries(groups).sort((a, b) => {
    const dA = new Date(a[1][0].date);
    const dB = new Date(b[1][0].date);
    return dB.getTime() - dA.getTime();
  });
}

// ... rest of the file (CampaignCreateFooter, CampaignCreateLayout, CampaignStepPage, CampaignsListPage) is unchanged ...

export default function CampaignsPageRoutes() {
  return (
    <CampaignsProvider>
      <Routes>
        <Route path="/" element={<CampaignsListPage />} />
        <Route path=":id/message" element={<CampaignStepPage step="message" />} />
        <Route path=":id/recipients" element={<CampaignStepPage step="recipients" />} />
        <Route path=":id/schedule" element={<CampaignStepPage step="schedule" />} />
        <Route path=":id/review" element={<CampaignStepPage step="review" />} />
        <Route path="create/message" element={<Navigate to="/" replace />} />
        <Route path="create/recipients" element={<Navigate to="/" replace />} />
        <Route path="create/schedule" element={<Navigate to="/" replace />} />
        <Route path="create/review" element={<Navigate to="/" replace />} />
        <Route path="recipients" element={<Navigate to="/" replace />} />
        <Route path="schedule" element={<Navigate to="/" replace />} />
        <Route path="review" element={<Navigate to="/" replace />} />
      </Routes>
    </CampaignsProvider>
  );
}