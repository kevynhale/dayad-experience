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

function Stepper({ step, campaignName }: { step: Step; campaignName: string }) {
  return (
    <div className="w-full bg-white sticky top-0 z-30 border-b border-gray-200">
      <div className="flex items-center px-8 pt-6 pb-2">
        <input
          className="border border-gray-300 rounded px-3 py-1.5 text-lg font-semibold mr-8"
          style={{ minWidth: 260, maxWidth: 340, fontSize: 18 }}
          value={campaignName}
          readOnly
        />
        <div className="flex-1 flex items-center gap-0">
          {STEPS.map((label, idx) => (
            <React.Fragment key={label}>
              <div className="flex flex-col items-center min-w-[120px]">
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full border-2 flex items-center justify-center`}
                    style={{
                      width: 28,
                      height: 28,
                      borderColor: idx <= step ? GREEN : "#e5e7eb",
                      background: idx < step ? GREEN : "#fff",
                      color: idx < step ? "#fff" : GREEN,
                      fontWeight: 700,
                      fontSize: 16,
                    }}
                  >
                    {idx < step ? (
                      <CheckCircle className="w-5 h-5" style={{ color: "#fff" }} />
                    ) : (
                      idx + 1
                    )}
                  </span>
                </div>
                <span
                  className={`text-sm mt-1 font-medium ${idx <= step ? "text-black" : "text-gray-400"}`}
                  style={{
                    color: idx <= step ? GREEN : "#bdbdbd",
                    fontWeight: idx === step ? 700 : 500,
                  }}
                >
                  {label}
                </span>
              </div>
              {idx < STEPS.length - 1 && (
                <div
                  className="flex-1 h-1"
                  style={{
                    background: idx < step ? GREEN : "#e5e7eb",
                    minWidth: 32,
                    maxWidth: 80,
                    margin: "0 8px",
                  }}
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}

// ... MessageStep, RecipientsStep, FinalizeStep, ReviewStep unchanged ...

// (Omitted for brevity, see previous code for these step components)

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

  // Modal overlay: only covers the content area, not the whole viewport
  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center"
      style={{
        background: "rgba(60,60,60,0.18)",
        left: "var(--dyad-content-left, 0)",
        top: "var(--dyad-content-top, 0)",
        right: "var(--dyad-content-right, 0)",
        bottom: "var(--dyad-content-bottom, 0)",
      }}
    >
      <div
        className="flex flex-col bg-white rounded-2xl shadow-2xl border border-gray-200 w-full max-w-5xl max-h-[90vh] min-h-[600px] relative"
        style={{
          minWidth: 900,
          maxWidth: 1100,
          width: "90vw",
          overflow: "hidden",
        }}
      >
        <Stepper step={step} campaignName={campaignName} />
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
        {/* Close button in top right */}
        <button
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100"
          aria-label="Close"
          onClick={onClose}
          style={{ zIndex: 20 }}
        >
          <X className="w-6 h-6 text-gray-500" />
        </button>
      </div>
    </div>
  );
}