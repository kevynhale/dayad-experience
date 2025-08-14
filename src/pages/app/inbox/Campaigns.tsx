import React, { useState } from "react";
import { Plus, FileText, Search, ChevronDown, Calendar, MessageSquare, MoreVertical, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate, Routes, Route } from "react-router-dom";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { CampaignCreateLayout } from "@/components/CampaignCreateLayout";

// Export campaigns array for use in detail page
export const campaigns = [
  {
    id: "1",
    title: "New Campaign 6/27/2025",
    message: "kk",
    date: new Date("2025-06-27T12:03:00-06:00"),
    status: "Draft",
    from: "+14387006367",
  },
  {
    id: "2",
    title: "Sandeep Campaign 2025-04-02",
    message: "test 1",
    date: new Date("2025-04-02T07:47:00-06:00"),
    status: "Draft",
    from: "+14387006367",
  },
  {
    id: "3",
    title: "Campaign from recipients",
    message: "Testing once more",
    date: new Date("2025-03-12T12:05:00-06:00"),
    status: "Sent",
    from: "+14387006367",
  },
  {
    id: "4",
    title: "New Campaign 3/12/2025",
    message: "Hello",
    date: new Date("2025-03-12T12:05:00-06:00"),
    status: "Sent",
    from: "+14387006367",
  },
  {
    id: "5",
    title: "Paused Campaign",
    message: "Paused message",
    date: new Date("2025-02-10T10:00:00-06:00"),
    status: "Paused",
    from: "+14387006367",
  },
  {
    id: "6",
    title: "Scheduled Campaign",
    message: "Scheduled message",
    date: new Date("2025-02-15T10:00:00-06:00"),
    status: "Scheduled",
    from: "+14387006367",
  },
  {
    id: "7",
    title: "Sending Campaign",
    message: "Sending message",
    date: new Date("2025-02-16T10:00:00-06:00"),
    status: "Sending",
    from: "+14387006367",
  },
  {
    id: "8",
    title: "Canceled Campaign",
    message: "Canceled message",
    date: new Date("2025-02-17T10:00:00-06:00"),
    status: "Canceled",
    from: "+14387006367",
  },
];

// Helper to group campaigns by month/year
function groupCampaignsByMonth(campaigns: typeof campaigns) {
  const groups: Record<string, typeof campaigns> = {};
  for (const c of campaigns) {
    const key = c.date.toLocaleString("default", { month: "long", year: "numeric" });
    if (!groups[key]) groups[key] = [];
    groups[key].push(c);
  }
  // Sort months descending
  return Object.entries(groups).sort((a, b) => {
    const dA = new Date(a[1][0].date);
    const dB = new Date(b[1][0].date);
    return dB.getTime() - dA.getTime();
  });
}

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
const TOPBAR_HEIGHT = 46; // px, matches your layout's top bar

// --- Shared blank content for all steps for now ---
function BlankStep({ step }: { step: number }) {
  const [title, setTitle] = useState("New Campaign 8/14/2025");
  return (
    <CampaignCreateLayout
      step={step}
      title={title}
      onTitleChange={setTitle}
      onCancel={() => {}}
      onSaveDraft={() => {}}
      onBack={() => {}}
      onNext={() => {}}
      disableBack={step === 0}
      disableNext={false}
    >
      {/* Content area left blank for now */}
    </CampaignCreateLayout>
  );
}

// --- Main Campaigns List Page (unchanged) ---
function CampaignsListPage() {
  const [tab, setTab] = useState<"campaigns" | "templates">("campaigns");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("Any");
  const [statusOpen, setStatusOpen] = useState(false);
  const [from, setFrom] = useState("All numbers");
  const navigate = useNavigate();

  // ... rest unchanged ...
  // (omitted for brevity)
}

// --- Main Export: Handles routing for campaign creation steps ---
export default function CampaignsPageRoutes() {
  return (
    <Routes>
      <Route path="/" element={<CampaignsListPage />} />
      <Route path="create/message" element={<BlankStep step={0} />} />
      <Route path="create/recipients" element={<BlankStep step={1} />} />
      <Route path="create/schedule" element={<BlankStep step={2} />} />
      <Route path="create/review" element={<BlankStep step={3} />} />
    </Routes>
  );
}