import React, { useState } from "react";
import { CheckCircle, ChevronRight, ChevronLeft, Info, Users, Clock, Calendar, Smartphone, ToggleRight, ToggleLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

// Sidebar navigation items (simplified for demo)
const sidebarItems = [
  { label: "All inboxes", children: [
    { label: "Unassigned" },
    { label: "Assigned to me" },
    { label: "Assigned to others" },
    { label: "My unreads", badge: 9 },
    { label: "Campaigns Chat Queue", badge: 3 },
    { label: "Email Inbox", badge: 2 },
    { label: "Héli Chat Queue OLD", badge: 4 },
  ]},
  { label: "Closed conversations" },
  { label: "Campaigns", active: true },
  { label: "Direct chats" },
  { label: "Team chats" },
  { label: "Favorites" },
];

// Stepper steps
const steps = [
  { label: "Write your message" },
  { label: "Pick your recipients" },
  { label: "Finalize your campaign" },
  { label: "Review and send campaign" },
];

// Step 3: Finalize UI
function FinalizeStep({
  sendOption,
  setSendOption,
  customDate,
  setCustomDate,
  skipOpenConvos,
  setSkipOpenConvos,
  onlyDuringHours,
  setOnlyDuringHours,
}: {
  sendOption: string;
  setSendOption: (v: string) => void;
  customDate: string;
  setCustomDate: (v: string) => void;
  skipOpenConvos: boolean;
  setSkipOpenConvos: (v: boolean) => void;
  onlyDuringHours: boolean;
  setOnlyDuringHours: (v: boolean) => void;
}) {
  const sendOptions = [
    { key: "now", label: "Now", desc: "Send now" },
    { key: "tomorrow-10", label: "Tomorrow", desc: "10:00 AM" },
    { key: "tomorrow-12", label: "Tomorrow", desc: "12:00 PM" },
    { key: "tomorrow-16", label: "Tomorrow", desc: "4:00 PM" },
    { key: "custom", label: "Custom", desc: "Pick a time" },
  ];
  return (
    <div className="max-w-2xl mx-auto w-full">
      <h2 className="text-2xl font-bold mb-6">Finalize your campaign</h2>
      <div className="mb-8">
        <div className="font-semibold text-lg mb-2">Send your campaign</div>
        <div className="flex gap-3 mb-2">
          {sendOptions.map(opt => (
            <button
              key={opt.key}
              className={`flex flex-col items-center justify-center px-6 py-4 border rounded-md min-w-[120px] transition
                ${sendOption === opt.key ? "border-[#1b8756] bg-[#eafaf3]" : "border-gray-300 bg-white"}
                hover:border-[#1b8756]`}
              onClick={() => setSendOption(opt.key)}
              type="button"
              aria-pressed={sendOption === opt.key}
            >
              <span className={`text-base font-semibold ${sendOption === opt.key ? "text-[#1b8756]" : "text-black"}`}>{opt.label}</span>
              <span className={`text-sm ${sendOption === opt.key ? "text-[#1b8756]" : "text-gray-600"}`}>{opt.desc}</span>
              {opt.key === "custom" && sendOption === "custom" && (
                <input
                  type="datetime-local"
                  className="mt-2 border border-gray-300 rounded px-2 py-1 text-sm"
                  value={customDate}
                  onChange={e => setCustomDate(e.target.value)}
                  aria-label="Pick custom date and time"
                />
              )}
            </button>
          ))}
        </div>
        <div className="mt-2">
          <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded px-4 py-2 text-sm text-gray-700">
            <Info className="w-4 h-4 text-gray-400" />
            Your campaign will stop partway and finish sending tomorrow morning.
          </div>
        </div>
      </div>
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <span className="font-semibold text-lg">Campaign settings</span>
          <span className="ml-2 px-2 py-0.5 rounded bg-gray-100 text-gray-700 text-xs font-medium">Optional</span>
        </div>
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <button
              className="flex items-center"
              onClick={() => setSkipOpenConvos(!skipOpenConvos)}
              aria-pressed={skipOpenConvos}
              type="button"
              tabIndex={0}
            >
              {skipOpenConvos ? (
                <ToggleRight className="w-8 h-8 text-[#1b8756]" />
              ) : (
                <ToggleLeft className="w-8 h-8 text-gray-400" />
              )}
            </button>
            <div>
              <div className="font-medium text-base">Skip contacts with open conversations</div>
              <div className="text-sm text-gray-500">Sending too many messages may cause contacts to unsubscribe.</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              className="flex items-center"
              onClick={() => setOnlyDuringHours(!onlyDuringHours)}
              aria-pressed={onlyDuringHours}
              type="button"
              tabIndex={0}
            >
              {onlyDuringHours ? (
                <ToggleRight className="w-8 h-8 text-[#1b8756]" />
              ) : (
                <ToggleLeft className="w-8 h-8 text-gray-400" />
              )}
            </button>
            <div>
              <div className="font-medium text-base">Only send during recipients' normal hours</div>
              <div className="text-sm text-gray-500">
                Messages will only send between 9:00 AM – 8:00 PM in the recipient's time zone. Campaigns will pause until the next day if needed.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Stepper UI
function Stepper({ step, setStep, completed }: { step: number; setStep: (n: number) => void; completed: boolean[] }) {
  return (
    <div className="flex items-center gap-0 w-full mb-8">
      {steps.map((s, i) => (
        <React.Fragment key={s.label}>
          <div className="flex flex-col items-center flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <button
                className={`w-7 h-7 rounded-full border-2 flex items-center justify-center font-bold text-base
                  ${i < step ? "border-[#1b8756] bg-[#1b8756] text-white" :
                    i === step ? "border-[#1b8756] bg-white text-[#1b8756]" :
                    "border-gray-300 bg-white text-gray-400"}
                `}
                onClick={() => i <= step && setStep(i)}
                aria-current={i === step ? "step" : undefined}
                aria-label={s.label}
                tabIndex={0}
                disabled={i > step + 1}
              >
                {i < step ? <CheckCircle className="w-5 h-5" /> : i + 1}
              </button>
              <span className={`ml-2 font-medium text-base ${i <= step ? "text-[#1b8756]" : "text-gray-400"}`}>{s.label}</span>
            </div>
          </div>
          {i < steps.length - 1 && (
            <div className={`flex-1 h-1 ${i < step ? "bg-[#1b8756]" : "bg-gray-200"}`} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

// Main Campaign Creation Flow
export default function CampaignCreate({
  onCancel,
  onSaveDraft,
}: {
  onCancel?: () => void;
  onSaveDraft?: () => void;
}) {
  const [step, setStep] = useState(2); // Start at Finalize step for demo
  const [sendOption, setSendOption] = useState("now");
  const [customDate, setCustomDate] = useState("");
  const [skipOpenConvos, setSkipOpenConvos] = useState(true);
  const [onlyDuringHours, setOnlyDuringHours] = useState(true);

  // For stepper: mark previous steps as completed
  const completed = [step > 0, step > 1, step > 2, step > 3];

  // Navigation actions
  function handleCancel() {
    if (onCancel) onCancel();
  }
  function handleSaveDraft() {
    if (onSaveDraft) onSaveDraft();
  }
  function handleBack() { setStep(s => Math.max(0, s - 1)); }
  function handleNext() { setStep(s => Math.min(3, s + 1)); }

  return (
    <div
      className="flex h-full w-full bg-white"
      style={{
        height: "100%",
        minHeight: 0,
        maxHeight: "100%",
        overflow: "hidden",
      }}
    >
      {/* Sidebar */}
      <aside className="w-64 min-w-[220px] bg-[#f7f7f7] border-r border-gray-200 flex flex-col h-full overflow-y-auto">
        <div className="px-6 pt-6 pb-2">
          <button className="w-full bg-black text-white rounded py-2 font-semibold mb-4">+ New message</button>
        </div>
        <nav className="flex-1 flex flex-col gap-0">
          {sidebarItems.map((item, idx) =>
            item.children ? (
              <div key={item.label} className="mb-2">
                <div className="px-6 py-2 text-gray-700 font-semibold">{item.label}</div>
                <div>
                  {item.children.map(child => (
                    <div key={child.label} className="flex items-center px-8 py-1 text-gray-800 text-base">
                      <span>{child.label}</span>
                      {child.badge && (
                        <span className="ml-2 px-2 py-0.5 rounded bg-gray-200 text-xs font-bold">{child.badge}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div
                key={item.label}
                className={`px-6 py-2 text-base font-medium cursor-pointer ${item.active ? "bg-[#1b8756] text-white rounded-l-lg" : "text-gray-800 hover:bg-gray-100"}`}
              >
                {item.label}
              </div>
            )
          )}
        </nav>
        <div className="px-6 py-4 text-xs text-gray-400 border-t border-gray-200">Inbox v0.668.2</div>
      </aside>
      {/* Main content */}
      <main className="flex-1 flex flex-col min-h-0 min-w-0 bg-white h-full" style={{ height: "100%", minHeight: 0, maxHeight: "100%", overflow: "hidden" }}>
        {/* Top: Campaign name and stepper */}
        <div className="px-10 pt-8 pb-2 bg-white border-b border-gray-100">
          <div className="mb-4">
            <input
              className="border border-gray-300 rounded px-3 py-2 text-lg font-semibold"
              value="New Campaign 8/13/2025"
              readOnly
              style={{ minWidth: 320, maxWidth: 400 }}
              aria-label="Campaign name"
            />
          </div>
          <Stepper step={step} setStep={setStep} completed={completed} />
        </div>
        {/* Step content */}
        <div className="flex-1 flex flex-col justify-start items-stretch bg-white px-10 py-8 min-h-0 overflow-y-auto">
          {step === 2 && (
            <FinalizeStep
              sendOption={sendOption}
              setSendOption={setSendOption}
              customDate={customDate}
              setCustomDate={setCustomDate}
              skipOpenConvos={skipOpenConvos}
              setSkipOpenConvos={setSkipOpenConvos}
              onlyDuringHours={onlyDuringHours}
              setOnlyDuringHours={setOnlyDuringHours}
            />
          )}
          {/* Other steps would go here */}
        </div>
        {/* Sticky footer actions */}
        <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-between items-center px-10 py-4 z-10">
          <Button variant="outline" className="border-[#1b8756] text-[#1b8756] font-medium px-6 py-2 rounded" onClick={handleCancel}>
            Cancel
          </Button>
          <div className="flex gap-2">
            <Button variant="ghost" className="text-black font-medium px-6 py-2 rounded" onClick={handleSaveDraft}>
              Save draft
            </Button>
            <Button variant="outline" className="border-gray-300 text-black font-medium px-6 py-2 rounded" onClick={handleBack}>
              Back
            </Button>
            <Button className="bg-black text-white font-semibold px-6 py-2 rounded" onClick={handleNext}>
              Next
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}