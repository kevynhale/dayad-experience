import React, { useState } from "react";
import { Plus, FileText, Search, ChevronDown, Calendar, MessageSquare, MoreVertical, Check, Inbox } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate, Routes, Route, Navigate, useParams, useLocation } from "react-router-dom";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { CampaignCreateHeader } from "@/components/CampaignCreateHeader";

// ... (all helper functions and components as before) ...

// --- Main Export: Handles routing for campaign wizard steps ---
function CampaignsPageRoutes() {
  // Initial campaigns (moved from static export)
  const [campaigns, setCampaigns] = useState([
    {
      id: "1",
      title: "New Campaign 6/27/2025",
      message: "kk",
      date: new Date("2025-06-27T12:03:00-06:00"),
      status: "Draft",
      from: "+14387006367",
      currentStep: "message",
      saved: true,
      name: "",
      createdAt: new Date("2025-06-27T12:03:00-06:00"),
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
      name: "",
      createdAt: new Date("2025-04-02T07:47:00-06:00"),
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
      name: "",
      createdAt: new Date("2025-03-12T12:05:00-06:00"),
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
      name: "",
      createdAt: new Date("2025-03-12T12:05:00-06:00"),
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
      name: "",
      createdAt: new Date("2025-02-10T10:00:00-06:00"),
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
      name: "",
      createdAt: new Date("2025-02-15T10:00:00-06:00"),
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
      name: "",
      createdAt: new Date("2025-02-16T10:00:00-06:00"),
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
      name: "",
      createdAt: new Date("2025-02-17T10:00:00-06:00"),
    },
  ]);

  return (
    <Routes>
      <Route
        index
        element={
          <CampaignsListPage campaigns={campaigns} setCampaigns={setCampaigns} />
        }
      />
      <Route
        path=":id/message"
        element={
          <CampaignStepPage campaigns={campaigns} setCampaigns={setCampaigns} step="message" />
        }
      />
      <Route
        path=":id/recipients"
        element={
          <CampaignStepPage campaigns={campaigns} setCampaigns={setCampaigns} step="recipients" />
        }
      />
      <Route
        path=":id/schedule"
        element={
          <CampaignStepPage campaigns={campaigns} setCampaigns={setCampaigns} step="schedule" />
        }
      />
      <Route
        path=":id/review"
        element={
          <CampaignStepPage campaigns={campaigns} setCampaigns={setCampaigns} step="review" />
        }
      />
      <Route path="*" element={<Navigate to="." replace />} />
    </Routes>
  );
}

export default CampaignsPageRoutes;