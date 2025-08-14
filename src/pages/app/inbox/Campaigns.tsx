import React, { useState } from "react";
import { Plus, FileText, Search, ChevronDown, Calendar, MessageSquare, MoreVertical, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate, Routes, Route, Navigate } from "react-router-dom";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";

// --- Export campaigns array for use in detail page ---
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

// ... rest of the file unchanged ...

function CampaignCreateLayout({
  children,
  footer,
}: {
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <div className="flex flex-col h-full min-h-0 w-full max-w-3xl mx-auto bg-white" style={{ minHeight: "calc(100vh - 46px)" }}>
      <div className="flex-1 min-h-0">{children}</div>
      {footer}
    </div>
  );
}

// --- Blank pages for campaign creation steps (do NOT look up campaign by ID) ---
function CreateMessagePage() {
  const navigate = useNavigate();
  return (
    <CampaignCreateLayout
      footer={
        <CampaignCreateFooter
          onCancel={() => navigate("/app/inbox/campaigns")}
          onNext={() => navigate("../recipients")}
          showBack={false}
          showNext={true}
          nextDisabled={false}
        />
      }
    >
      {/* Blank content for now */}
      <div className="p-8">
        <h2 className="text-2xl font-bold mb-4">Create Campaign: Message</h2>
        <p className="text-gray-600">This is the message step of the campaign creation flow.</p>
      </div>
    </CampaignCreateLayout>
  );
}
function CreateRecipientsPage() {
  const navigate = useNavigate();
  return (
    <CampaignCreateLayout
      footer={
        <CampaignCreateFooter
          onCancel={() => navigate("/app/inbox/campaigns")}
          onBack={() => navigate("../message")}
          onNext={() => navigate("../schedule")}
          showBack={true}
          showNext={true}
          backDisabled={false}
          nextDisabled={false}
        />
      }
    >
      <div className="p-8">
        <h2 className="text-2xl font-bold mb-4">Create Campaign: Recipients</h2>
        <p className="text-gray-600">This is the recipients step of the campaign creation flow.</p>
      </div>
    </CampaignCreateLayout>
  );
}
function CreateSchedulePage() {
  const navigate = useNavigate();
  return (
    <CampaignCreateLayout
      footer={
        <CampaignCreateFooter
          onCancel={() => navigate("/app/inbox/campaigns")}
          onBack={() => navigate("../recipients")}
          onNext={() => navigate("../review")}
          showBack={true}
          showNext={true}
          backDisabled={false}
          nextDisabled={false}
        />
      }
    >
      <div className="p-8">
        <h2 className="text-2xl font-bold mb-4">Create Campaign: Schedule</h2>
        <p className="text-gray-600">This is the schedule step of the campaign creation flow.</p>
      </div>
    </CampaignCreateLayout>
  );
}
function CreateReviewPage() {
  const navigate = useNavigate();
  function handleSend() {
    // For now, just go back to campaigns list
    navigate("/app/inbox/campaigns");
  }
  return (
    <CampaignCreateLayout
      footer={
        <CampaignCreateFooter
          onCancel={() => navigate("/app/inbox/campaigns")}
          onBack={() => navigate("../schedule")}
          showBack={true}
          showNext={false}
          sendButton={true}
          onSend={handleSend}
        />
      }
    >
      <div className="p-8">
        <h2 className="text-2xl font-bold mb-4">Create Campaign: Review</h2>
        <p className="text-gray-600">This is the review step of the campaign creation flow.</p>
      </div>
    </CampaignCreateLayout>
  );
}

// ... rest of the file unchanged (CampaignsListPage, etc.) ...

export default function CampaignsPageRoutes() {
  return (
    <Routes>
      <Route path="/" element={<CampaignsListPage />} />
      <Route path="create/message" element={<CreateMessagePage />} />
      <Route path="create/recipients" element={<CreateRecipientsPage />} />
      <Route path="create/schedule" element={<CreateSchedulePage />} />
      <Route path="create/review" element={<CreateReviewPage />} />
      {/* Redirects for legacy or mistyped URLs */}
      <Route path="recipients" element={<Navigate to="create/recipients" replace />} />
      <Route path="schedule" element={<Navigate to="create/schedule" replace />} />
      <Route path="review" element={<Navigate to="create/review" replace />} />
    </Routes>
  );
}