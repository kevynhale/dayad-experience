import React, { useState } from "react";
import { Plus, FileText, Search, ChevronDown, Calendar, MessageSquare, MoreVertical, Check, Inbox, ChevronLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate, Routes, Route, Navigate, useParams, useLocation, Link } from "react-router-dom";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";

// ... (rest of the file unchanged above) ...

// --- Wizard Step Pages ---
function CampaignStepPage({
  campaigns,
  setCampaigns,
  step,
}: {
  campaigns: Campaign[];
  setCampaigns: React.Dispatch<React.SetStateAction<Campaign[]>>;
  step: "message" | "recipients" | "schedule" | "review";
}) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  // Find campaign by id
  const campaign = campaigns.find(c => c.id === id);

  // Step order for navigation
  const steps = ["message", "recipients", "schedule", "review"];
  const stepIdx = steps.indexOf(step);

  // Step labels for header
  const stepLabels: Record<string, string> = {
    message: "Message",
    recipients: "Recipients",
    schedule: "Schedule",
    review: "Review",
  };

  // Save draft handler
  function handleSaveDraft() {
    setCampaigns(prev =>
      prev.map(c =>
        c.id === id
          ? { ...c, status: "Draft", saved: true, currentStep: step }
          : c
      )
    );
    navigate("/app/inbox/campaigns");
  }

  // Cancel handler: if campaign is draft and not saved, remove it
  function handleCancel() {
    setCampaigns(prev => {
      const c = prev.find(c => c.id === id);
      if (c && c.status === "Draft" && !c.saved) {
        return prev.filter(c => c.id !== id);
      }
      return prev;
    });
    navigate("/app/inbox/campaigns");
  }

  // On step change, update currentStep in campaign
  React.useEffect(() => {
    setCampaigns(prev =>
      prev.map(c =>
        c.id === id
          ? { ...c, currentStep: step }
          : c
      )
    );
    // eslint-disable-next-line
  }, [id, step]);

  if (!campaign) {
    return (
      <div className="flex flex-col items-center justify-center h-full w-full p-12">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Campaign not found</h1>
        <p className="text-gray-500 mb-4">The campaign you are looking for does not exist.</p>
        <Button onClick={() => navigate("/app/inbox/campaigns")}>Back to Campaigns</Button>
      </div>
    );
  }

  // --- HEADER ---
  const header = (
    <div className="flex items-center gap-4 px-8 pt-8 pb-4 border-b border-gray-100 bg-white">
      <Link
        to="/app/inbox/campaigns"
        className="flex items-center gap-1 text-blue-700 hover:underline text-base font-medium"
        style={{ minWidth: 0 }}
      >
        <ChevronLeft className="w-5 h-5" />
        Back to campaigns
      </Link>
      <div className="flex-1" />
      <div className="flex flex-col items-end">
        <span className="text-2xl font-bold text-black">
          {campaign.title || "New Campaign"}
        </span>
        <span className="text-base text-gray-500 font-medium mt-1">
          Step: {stepLabels[step] || step}
        </span>
      </div>
    </div>
  );

  // Placeholder content for each step
  let content = null;
  if (step === "message") {
    content = <div className="p-8"><h1 className="text-3xl font-bold mb-2">1. Message</h1><div className="text-lg text-gray-700">Edit your campaign message here.</div></div>;
  } else if (step === "recipients") {
    content = <div className="p-8"><h1 className="text-3xl font-bold mb-2">2. Recipients</h1><div className="text-lg text-gray-700">Select recipients for your campaign.</div></div>;
  } else if (step === "schedule") {
    content = <div className="p-8"><h1 className="text-3xl font-bold mb-2">3. Schedule</h1><div className="text-lg text-gray-700">Schedule your campaign.</div></div>;
  } else if (step === "review") {
    content = <div className="p-8"><h1 className="text-3xl font-bold mb-2">4. Review</h1><div className="text-lg text-gray-700">Review and send your campaign.</div></div>;
  }

  return (
    <CampaignCreateLayout
      footer={
        <CampaignCreateFooter
          onCancel={handleCancel}
          onBack={stepIdx > 0 ? () => navigate(`/app/inbox/campaigns/${id}/${steps[stepIdx - 1]}`) : undefined}
          onNext={stepIdx < steps.length - 1 ? () => navigate(`/app/inbox/campaigns/${id}/${steps[stepIdx + 1]}`) : undefined}
          onSaveDraft={handleSaveDraft}
          showBack={stepIdx > 0}
          showNext={stepIdx < steps.length - 1}
          sendButton={step === "review"}
          onSend={step === "review" ? () => navigate("/app/inbox/campaigns") : undefined}
        />
      }
    >
      {header}
      {content}
    </CampaignCreateLayout>
  );
}

// ... (rest of the file unchanged below) ...