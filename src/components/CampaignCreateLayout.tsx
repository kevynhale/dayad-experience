import React from "react";

const STEPS = [
  "Write your message",
  "Pick your recipients",
  "Finalize your campaign",
  "Review and send campaign",
];

type CampaignCreateLayoutProps = {
  step: number; // 0-based index
  title: string;
  onTitleChange?: (v: string) => void;
  onCancel?: () => void;
  onSaveDraft?: () => void;
  onBack?: () => void;
  onNext?: () => void;
  disableBack?: boolean;
  disableNext?: boolean;
  children?: React.ReactNode;
};

export function CampaignCreateLayout({
  step,
  title,
  onTitleChange,
  onCancel,
  onSaveDraft,
  onBack,
  onNext,
  disableBack,
  disableNext,
  children,
}: CampaignCreateLayoutProps) {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Top: Title and stepper */}
      <div className="w-full px-4 pt-6 pb-2 border-b border-gray-200 bg-white">
        <div className="flex items-end gap-8">
          {/* Title input */}
          <input
            className="font-semibold text-lg border border-gray-300 rounded px-3 py-1.5 mr-8"
            style={{ width: 280, minWidth: 180, maxWidth: 340 }}
            value={title}
            onChange={e => onTitleChange?.(e.target.value)}
            aria-label="Campaign title"
          />
          {/* Stepper */}
          <div className="flex-1 flex items-center gap-0">
            {STEPS.map((label, idx) => (
              <React.Fragment key={label}>
                <div className="flex flex-col items-center min-w-[160px]">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-base border-2 ${
                        idx < step
                          ? "bg-green-600 border-green-600 text-white"
                          : idx === step
                          ? "bg-green-100 border-green-600 text-green-700"
                          : "bg-gray-100 border-gray-300 text-gray-400"
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span
                      className={`font-medium text-base ml-2 ${
                        idx === step
                          ? "text-black"
                          : idx < step
                          ? "text-green-700"
                          : "text-gray-400"
                      }`}
                    >
                      {label}
                    </span>
                  </div>
                </div>
                {idx < STEPS.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 mx-2 ${
                      idx < step
                        ? "bg-green-600"
                        : "bg-gray-200"
                    }`}
                    style={{ minWidth: 24 }}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
      {/* Main content area */}
      <div className="flex-1 flex flex-col px-0 py-0">{children}</div>
      {/* Bottom bar */}
      <div className="w-full border-t border-gray-200 bg-white py-4 px-8 flex items-center justify-between sticky bottom-0 left-0 right-0 z-20">
        <div>
          <button
            className="border border-green-600 text-green-700 font-medium rounded px-5 py-2 bg-white hover:bg-green-50 transition"
            type="button"
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button
            className="font-medium text-black bg-transparent border-0 px-4 py-2 rounded hover:underline"
            type="button"
            onClick={onSaveDraft}
          >
            Save draft
          </button>
          <button
            className={`rounded px-5 py-2 text-base font-medium border border-gray-300 bg-gray-100 text-gray-400 cursor-not-allowed`}
            type="button"
            disabled
            style={{ marginRight: 8 }}
          >
            Back
          </button>
          <button
            className={`rounded px-5 py-2 text-base font-medium border border-gray-300 bg-gray-100 text-gray-400 cursor-not-allowed`}
            type="button"
            disabled
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}