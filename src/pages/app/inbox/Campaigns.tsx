import React, { useState } from "react";
import { Plus, FileText, Search, ChevronDown, Calendar, MessageSquare, MoreVertical, Check, Inbox } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate, Routes, Route, Navigate, useParams, useLocation } from "react-router-dom";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { CampaignWizardHeader } from "@/components/CampaignWizardHeader";

// ... (rest of the file unchanged above)

function CampaignCreateLayout({
  children,
  footer,
  header,
}: {
  children: React.ReactNode;
  footer: React.ReactNode;
  header?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col h-full min-h-0 w-full bg-white" style={{ minHeight: "calc(100vh - 46px)" }}>
      {header}
      <div className="flex-1 min-h-0 flex flex-col items-center">
        <div className="w-full max-w-3xl">{children}</div>
      </div>
      {footer}
    </div>
  );
}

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
  const campaign = campaigns.find(c => c.id === id);

  const steps = ["message", "recipients", "schedule", "review"];
  const stepIdx = steps.indexOf(step);

  // Step labels for header
  const stepLabels = [
    "Message",
    "Recipients",
    "Schedule",
    "Review",
  ];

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
      header={
        <CampaignWizardHeader
          step={stepIdx + 1}
          totalSteps={steps.length}
          stepLabel={stepLabels[stepIdx] || ""}
        />
      }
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
      {content}
    </CampaignCreateLayout>
  );
}

// ... (rest of the file unchanged)