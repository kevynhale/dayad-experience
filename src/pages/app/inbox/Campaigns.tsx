import React, { useState } from "react";
import { Plus, FileText, Search, ChevronDown, Calendar, MessageSquare, MoreVertical, Check, Inbox } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate, Routes, Route, Navigate, useParams, useLocation } from "react-router-dom";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { CampaignWizardHeader } from "@/components/CampaignWizardHeader";
import CampaignOverviewPage from "./CampaignOverviewPage";

// ... (rest of the file unchanged up to CampaignsListPage)

function CampaignsListPage({
  campaigns,
  setCampaigns,
}: {
  campaigns: any[];
  setCampaigns: React.Dispatch<React.SetStateAction<any[]>>;
}) {
  const [tab, setTab] = useState<"campaigns" | "templates">("campaigns");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("Any");
  const [statusOpen, setStatusOpen] = useState(false);

  // --- Custom popover state for From filter ---
  const [fromPopoverOpen, setFromPopoverOpen] = useState(false);
  const [from, setFrom] = useState("All numbers");

  const navigate = useNavigate();

  // Filtered campaigns
  let filtered = campaigns;
  if (status !== "Any") filtered = filtered.filter(c => c.status === status);
  if (from !== "All numbers") filtered = filtered.filter(c => c.from === from);
  if (search.trim()) {
    filtered = filtered.filter(
      c =>
        c.title.toLowerCase().includes(search.toLowerCase()) ||
        c.message.toLowerCase().includes(search.toLowerCase())
    );
  }

  const grouped = groupCampaignsByMonth(filtered);

  // Helper: format date for display
  function formatDate(date: Date) {
    return date.toLocaleString(undefined, {
      weekday: "long",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZoneName: "short",
    });
  }

  // Handler for "Create campaign" button
  function handleCreateCampaign() {
    // Generate a new ID (incremental for demo)
    const newId = (Math.max(0, ...campaigns.map(c => Number(c.id) || 0)) + 1).toString();
    const newCampaign: any = {
      id: newId,
      title: "",
      message: "",
      date: new Date(),
      status: "Draft",
      from: "",
      currentStep: "message",
      saved: false,
    };
    setCampaigns(prev => [...prev, newCampaign]);
    navigate(`/app/inbox/campaigns/${newId}/message`);
  }

  // Handler for clicking a campaign in the list
  function handleCampaignClick(c: any) {
    if (c.status === "Draft") {
      // Go to last incomplete step or first step
      const step = c.currentStep || "message";
      navigate(`/app/inbox/campaigns/${c.id}/${step}`);
    } else {
      // Go to overview page for non-draft
      navigate(`/app/inbox/campaigns/${c.id}`);
    }
  }

  // ... rest of CampaignsListPage unchanged ...
  // (No changes to rendering, just updated click handler)
  // ... (rest of file unchanged)
}

// --- Main Export: Handles routing for campaign wizard steps ---
export default function CampaignsPageRoutes() {
  // Initial campaigns (moved from static export)
  const [campaigns, setCampaigns] = useState<any[]>([
    {
      id: "1",
      title: "New Campaign 6/27/2025",
      message: "kk",
      date: new Date("2025-06-27T12:03:00-06:00"),
      status: "Draft",
      from: "+14387006367",
      currentStep: "message",
      saved: true,
    },
    {
      id: "2",
      title: "Sandeep Campaign 2025-04-02",
      message: "test 1",
      date: new Date("2025-04-02T07:47:00-06:00"),
      status: "Draft",
      from: "+14387006367",
      currentStep: "message",
      saved: true,
    },
    {
      id: "3",
      title: "Campaign from recipients",
      message: "Testing once more",
      date: new Date("2025-03-12T12:05:00-06:00"),
      status: "Sent",
      from: "+14387006367",
      currentStep: "review",
      saved: true,
    },
    {
      id: "4",
      title: "New Campaign 3/12/2025",
      message: "Hello",
      date: new Date("2025-03-12T12:05:00-06:00"),
      status: "Sent",
      from: "+14387006367",
      currentStep: "review",
      saved: true,
    },
    {
      id: "5",
      title: "Paused Campaign",
      message: "Paused message",
      date: new Date("2025-02-10T10:00:00-06:00"),
      status: "Paused",
      from: "+14387006367",
      currentStep: "review",
      saved: true,
    },
    {
      id: "6",
      title: "Scheduled Campaign",
      message: "Scheduled message",
      date: new Date("2025-02-15T10:00:00-06:00"),
      status: "Scheduled",
      from: "+14387006367",
      currentStep: "review",
      saved: true,
    },
    {
      id: "7",
      title: "Sending Campaign",
      message: "Sending message",
      date: new Date("2025-02-16T10:00:00-06:00"),
      status: "Sending",
      from: "+14387006367",
      currentStep: "review",
      saved: true,
    },
    {
      id: "8",
      title: "Canceled Campaign",
      message: "Canceled message",
      date: new Date("2025-02-17T10:00:00-06:00"),
      status: "Canceled",
      from: "+14387006367",
      currentStep: "review",
      saved: true,
    },
  ]);

  return (
    <Routes>
      <Route path="/" element={<CampaignsListPage campaigns={campaigns} setCampaigns={setCampaigns} />} />
      <Route path=":id" element={<CampaignOverviewPage />} />
      <Route path=":id/message" element={<CampaignStepPage campaigns={campaigns} setCampaigns={setCampaigns} step="message" />} />
      <Route path=":id/recipients" element={<CampaignStepPage campaigns={campaigns} setCampaigns={setCampaigns} step="recipients" />} />
      <Route path=":id/schedule" element={<CampaignStepPage campaigns={campaigns} setCampaigns={setCampaigns} step="schedule" />} />
      <Route path=":id/review" element={<CampaignStepPage campaigns={campaigns} setCampaigns={setCampaigns} step="review" />} />
      {/* Redirects for legacy or mistyped URLs */}
      <Route path="create/message" element={<Navigate to="/" replace />} />
      <Route path="create/recipients" element={<Navigate to="/" replace />} />
      <Route path="create/schedule" element={<Navigate to="/" replace />} />
      <Route path="create/review" element={<Navigate to="/" replace />} />
      <Route path="recipients" element={<Navigate to="/" replace />} />
      <Route path="schedule" element={<Navigate to="/" replace />} />
      <Route path="review" element={<Navigate to="/" replace />} />
    </Routes>
  );
}