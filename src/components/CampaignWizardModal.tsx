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

function MessageStep({ message, setMessage }: { message: string; setMessage: (v: string) => void }) {
  return (
    <div className="flex flex-col md:flex-row gap-12 px-16 py-8">
      <div className="flex-1 max-w-2xl">
        <h2 className="text-2xl font-bold mb-4">Write your message</h2>
        <div className="mb-2 font-medium">From</div>
        <div className="mb-4">
          <select className="border border-gray-300 rounded px-3 py-2 w-full text-base">
            <option>Email Inbox +1 450 500 8371</option>
          </select>
        </div>
        <textarea
          className="w-full border border-gray-300 rounded px-3 py-2 text-base min-h-[120px] mb-2"
          placeholder="Craft a personal, engaging message for your campaign. Remember, shorter is better!"
          value={message}
          onChange={e => setMessage(e.target.value)}
        />
        <div className="flex items-center gap-2 mt-2">
          <input type="checkbox" id="save-template" className="accent-green-600" />
          <label htmlFor="save-template" className="text-base">Save as a campaign template</label>
          <span className="ml-auto text-sm text-gray-500">{message.length} characters · 1 credit</span>
          <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">SMS</span>
        </div>
        <div className="mt-4 bg-gray-50 border border-gray-200 rounded p-3 flex items-center gap-2">
          <LinkIcon className="w-5 h-5 text-green-700" />
          <span>
            <span className="text-green-700 font-medium">Insert a link</span> and track it to see how often it's visited.
          </span>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center">
        <div className="w-[320px] h-[520px] bg-black rounded-2xl flex flex-col items-center justify-start relative shadow-lg">
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-16 h-2 bg-white rounded-full opacity-40" />
          <div className="flex-1 w-full flex items-center justify-center">
            <div className="w-[90%] h-[80%] bg-white rounded-lg mt-12 flex items-center justify-center text-gray-400 text-center text-base">
              {message
                ? <span className="text-left w-full">{message}</span>
                : "Start writing to preview your campaign message here."}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RecipientsStep() {
  const [tab, setTab] = useState<"groups" | "contacts" | "numbers">("groups");
  return (
    <div className="px-16 py-8">
      <h2 className="text-2xl font-bold mb-2">Pick your recipients</h2>
      <div className="flex items-center gap-4 mb-2">
        <button
          className={`pb-2 border-b-2 text-base font-medium transition ${
            tab === "groups" ? "border-green-700 text-green-700" : "border-transparent text-gray-700"
          }`}
          onClick={() => setTab("groups")}
        >
          Groups (0)
        </button>
        <button
          className={`pb-2 border-b-2 text-base font-medium transition ${
            tab === "contacts" ? "border-green-700 text-green-700" : "border-transparent text-gray-700"
          }`}
          onClick={() => setTab("contacts")}
        >
          Contacts (0)
        </button>
        <button
          className={`pb-2 border-b-2 text-base font-medium transition ${
            tab === "numbers" ? "border-green-700 text-green-700" : "border-transparent text-gray-700"
          }`}
          onClick={() => setTab("numbers")}
        >
          Add numbers (0)
        </button>
      </div>
      <div className="border-b border-gray-200 mb-6" />
      {tab === "groups" && (
        <div>
          <textarea
            className="w-full border border-gray-300 rounded px-3 py-2 text-base min-h-[60px] mb-2"
            placeholder="Search groups"
          />
          <div className="bg-gray-50 border border-gray-200 rounded p-4 flex items-center gap-3 mt-4">
            <Users className="w-6 h-6 text-green-700" />
            <div>
              <div className="font-semibold">Easily send targeted messages with groups</div>
              <div className="text-sm text-gray-700">
                Organize your contacts into groups that matter to you – like new customers, industry, or location. Then just add the group to your campaign in a click.
              </div>
            </div>
            <button className="ml-auto p-1 rounded hover:bg-gray-200">
              <X className="w-4 h-4 text-gray-500" />
            </button>
          </div>
        </div>
      )}
      {tab === "contacts" && (
        <div>
          <div className="flex items-center gap-2 mb-2">
            <input
              className="border border-gray-300 rounded px-3 py-2 text-base flex-1"
              placeholder="Search"
            />
            <button className="border border-green-700 text-green-700 font-medium rounded px-3 py-2 flex items-center gap-1">
              Import <Download className="w-4 h-4" />
            </button>
          </div>
          <div className="border border-gray-200 rounded">
            <table className="w-full text-base">
              <thead>
                <tr>
                  <th className="text-left px-4 py-2 font-medium">Name</th>
                  <th className="text-left px-4 py-2 font-medium">Phone number</th>
                  <th className="text-left px-4 py-2"></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="px-4 py-2 text-gray-400" colSpan={3}>
                    No contacts found.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
      {tab === "numbers" && (
        <div>
          <textarea
            className="w-full border border-gray-300 rounded px-3 py-2 text-base min-h-[100px]"
            placeholder="Type or paste in a list of phone numbers separated by a comma, semicolon or new line then press Enter. Don't worry, we'll create contacts and handle duplicates for you."
          />
          <div className="text-xs text-gray-500 mt-2">
            Remember, you need to ensure you have expressed permission to send someone an SMS campaign.
          </div>
        </div>
      )}
    </div>
  );
}

function FinalizeStep() {
  const [sendTime, setSendTime] = useState("now");
  const [skipOpen, setSkipOpen] = useState(true);
  const [onlyNormalHours, setOnlyNormalHours] = useState(true);

  const timeOptions = [
    { label: "Now", value: "now", desc: "Send now" },
    { label: "Tomorrow 10:00 AM", value: "tomorrow-10", desc: "" },
    { label: "Tomorrow 12:00 PM", value: "tomorrow-12", desc: "" },
    { label: "Tomorrow 4:00 PM", value: "tomorrow-16", desc: "" },
    { label: "Custom", value: "custom", desc: "Pick a time" },
  ];

  return (
    <div className="px-16 py-8">
      <h2 className="text-2xl font-bold mb-6">Finalize your campaign</h2>
      <div className="mb-6">
        <div className="font-semibold mb-2">Send your campaign</div>
        <div className="flex gap-3">
          {timeOptions.map(opt => (
            <button
              key={opt.value}
              className={`border px-6 py-4 rounded-md text-base font-medium flex flex-col items-center min-w-[120px] ${
                sendTime === opt.value
                  ? "border-green-700 bg-green-50 text-green-700"
                  : "border-gray-300 bg-white text-gray-700"
              }`}
              onClick={() => setSendTime(opt.value)}
            >
              <span>{opt.label}</span>
              {opt.desc && <span className="text-xs text-gray-500">{opt.desc}</span>}
            </button>
          ))}
        </div>
        <div className="mt-3 text-sm text-gray-500 bg-gray-50 border border-gray-200 rounded px-4 py-2">
          Your campaign will stop partway and finish sending tomorrow morning
        </div>
      </div>
      <div className="mt-8">
        <div className="flex items-center gap-2 mb-2">
          <span className="font-semibold">Campaign settings</span>
          <span className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded">Optional</span>
        </div>
        <div className="flex items-center justify-between mb-2">
          <div>
            <div className="font-medium">Skip contacts with open conversations</div>
            <div className="text-xs text-gray-500">Sending too many messages may cause contacts to unsubscribe</div>
          </div>
          <label className="inline-flex items-center cursor-pointer ml-4">
            <input
              type="checkbox"
              checked={skipOpen}
              onChange={e => setSkipOpen(e.target.checked)}
              className="accent-green-700 w-5 h-5"
            />
          </label>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <div className="font-medium">Only send during recipients' normal hours</div>
            <div className="text-xs text-gray-500">
              Messages will only send between 9:00 AM–8:00 PM in the recipient's time zone. Campaigns will pause until the next day if needed.
            </div>
          </div>
          <label className="inline-flex items-center cursor-pointer ml-4">
            <input
              type="checkbox"
              checked={onlyNormalHours}
              onChange={e => setOnlyNormalHours(e.target.checked)}
              className="accent-green-700 w-5 h-5"
            />
          </label>
        </div>
      </div>
    </div>
  );
}

function ReviewStep({ message }: { message: string }) {
  return (
    <div className="flex flex-col md:flex-row gap-12 px-16 py-8">
      <div className="flex-1 max-w-2xl">
        <h2 className="text-2xl font-bold mb-4">You're nearly there. Make sure everything looks good.</h2>
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-4">
          <div className="font-semibold text-lg mb-2">New Campaign 8/13/2025</div>
          <div className="flex items-center gap-2 mb-2">
            <Phone className="w-5 h-5 text-gray-700" />
            <span className="font-medium">+14505008371</span>
          </div>
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-5 h-5 text-gray-700" />
            <span>1 recipient</span>
          </div>
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-5 h-5 text-gray-700" />
            <span>Wednesday, Aug 13, 8:47 PM MDT</span>
          </div>
          <div className="text-xs text-gray-500 mt-4">
            It's your responsibility to comply with applicable laws, including laws that may require consent before sending a message.
          </div>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center">
        <div className="w-[320px] h-[520px] bg-black rounded-2xl flex flex-col items-center justify-start relative shadow-lg">
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-16 h-2 bg-white rounded-full opacity-40" />
          <div className="flex-1 w-full flex items-center justify-center">
            <div className="w-[90%] h-[80%] bg-white rounded-lg mt-12 flex items-center justify-center text-gray-800 text-base">
              <div className="w-full">
                <div className="bg-green-50 rounded p-2 mb-2 text-left">GoTo: {message || "test"}</div>
                <div className="bg-green-50 rounded p-2 text-left">Reply STOP for opting out</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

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
    <div className="fixed inset-0 z-[120] flex flex-col bg-white" style={{ minHeight: "100vh", minWidth: "100vw" }}>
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