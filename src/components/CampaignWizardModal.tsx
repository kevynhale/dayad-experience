import React, { useState } from "react";
import { CheckCircle, ChevronRight, ChevronLeft, X, Download, Info, Link as LinkIcon, Users, User, Phone, Clock, Smartphone } from "lucide-react";

const GREEN = "#1b8756";

const STEPS = [
  "Write your message",
  "Pick your recipients",
  "Finalize your campaign",
  "Review and send campaign",
];

type Step = 0 | 1 | 2 | 3;

// ...rest of the code unchanged...

export function CampaignWizardModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [step, setStep] = useState<Step>(0);
  const [message, setMessage] = useState("");
  const campaignName = "New Campaign 8/13/2025";

  if (!open) return null;

  function handleNext() {
    if (step < 3) setStep((s) => (s + 1) as Step);
  }
  function handleBack() {
    if (step > 0) setStep((s) => (s - 1) as Step);
  }

  return (
    <div className="absolute inset-0 z-20 flex flex-col bg-white" style={{ minHeight: 0, minWidth: 0 }}>
      {/* Stepper */}
      <Stepper step={step} campaignName={campaignName} />
      {/* Main content */}
      <div className="flex-1 min-h-0 w-full overflow-y-auto">
        {step === 0 && <MessageStep message={message} setMessage={setMessage} />}
        {step === 1 && <RecipientsStep />}
        {step === 2 && <FinalizeStep />}
        {step === 3 && <ReviewStep message={message} />}
      </div>
      {/* Sticky footer */}
      <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-between items-center px-8 py-4 z-10">
        <button
          className="text-green-700 border border-green-700 rounded px-5 py-2 text-base font-medium hover:bg-green-50"
          type="button"
          onClick={onClose}
        >
          Cancel
        </button>
        <div className="flex gap-2 items-center">
          <button
            className="text-black font-medium px-5 py-2 rounded hover:bg-gray-100"
            type="button"
            style={{ border: "none", background: "none" }}
          >
            Save draft
          </button>
          {step > 0 && (
            <button
              className="border border-green-700 text-green-700 rounded px-5 py-2 text-base font-medium hover:bg-green-50"
              type="button"
              onClick={handleBack}
            >
              Back
            </button>
          )}
          {step < 3 ? (
            <button
              className="bg-black text-white rounded px-6 py-2 text-base font-medium hover:bg-gray-900"
              type="button"
              onClick={handleNext}
            >
              Next
            </button>
          ) : (
            <button
              className="bg-black text-white rounded px-6 py-2 text-base font-medium hover:bg-gray-900"
              type="button"
              onClick={onClose}
            >
              Send campaign
            </button>
          )}
        </div>
      </div>
    </div>
  );
}