import React, { useState } from "react";
import { CheckCircle, Circle, ChevronRight, ChevronLeft, Users, User, Plus, Info, Download, Search, Phone, Clock, Calendar, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";

// --- Stepper ---
function Stepper({ step }: { step: number }) {
  const steps = [
    "Write your message",
    "Pick your recipients",
    "Finalize your campaign",
    "Review and send campaign",
  ];
  return (
    <div className="flex items-center w-full mb-8 mt-2">
      {steps.map((label, idx) => (
        <React.Fragment key={label}>
          <div className="flex flex-col items-center min-w-[180px]">
            <div className="flex items-center">
              {step > idx ? (
                <CheckCircle className="w-6 h-6 text-green-600" />
              ) : step === idx ? (
                <div className="w-6 h-6 rounded-full border-2 border-green-600 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-green-600" />
                </div>
              ) : (
                <Circle className="w-6 h-6 text-gray-300" />
              )}
              <span className="ml-2 font-medium text-base" style={{ color: step >= idx ? "#1b8756" : "#bdbdbd" }}>
                {label}
              </span>
            </div>
          </div>
          {idx < steps.length - 1 && (
            <div className="flex-1 h-1 bg-gray-200 mx-2" />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

// --- Step 1: Write your message ---
function StepWriteMessage({ name, setName, message, setMessage }: any) {
  return (
    <div className="flex flex-row gap-12 items-start w-full">
      <div className="flex-1 max-w-xl">
        <input
          className="border border-gray-300 rounded px-3 py-2 text-lg font-semibold mb-6 w-full"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="New Campaign 8/14/2025"
          style={{ maxWidth: 340 }}
        />
        <div className="mb-2 font-bold text-2xl">Write your message</div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1" htmlFor="from">From</label>
          <select id="from" className="border border-gray-300 rounded px-3 py-2 w-full mb-2">
            <option>Email Inbox  +1 450 500 8371</option>
          </select>
        </div>
        <textarea
          className="border border-gray-300 rounded px-3 py-2 w-full min-h-[100px] text-base"
          placeholder="Craft a personal, engaging message for your campaign. Remember, shorter is better!"
          value={message}
          onChange={e => setMessage(e.target.value)}
        />
        <div className="flex items-center gap-2 mt-2">
          <input type="checkbox" id="save-template" className="w-4 h-4" />
          <label htmlFor="save-template" className="text-sm">Save as a campaign template</label>
          <span className="ml-auto text-xs text-gray-500">{message.length} characters · 1 credit <span className="ml-1 px-2 py-0.5 rounded bg-green-100 text-green-700">SMS</span></span>
        </div>
        <div className="mt-4 bg-green-50 border border-green-200 rounded px-4 py-3 text-green-700 text-sm flex items-center gap-2">
          <Info className="w-4 h-4" />
          Insert a link and track it to see how often it's visited.
        </div>
      </div>
      {/* Phone preview */}
      <div className="flex-1 flex items-start justify-center">
        <div className="bg-black rounded-[28px] shadow-lg" style={{ width: 320, height: 540, position: "relative" }}>
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-16 h-2 bg-gray-300 rounded" />
          <div className="absolute top-8 left-4 right-4 bottom-4 bg-white rounded-[18px] p-6 flex flex-col">
            {message ? (
              <div className="bg-green-50 rounded-lg px-4 py-2 mb-2 text-gray-900 text-base max-w-[220px]">
                GoTo: {message}
                <div className="text-xs text-gray-500 mt-2">Reply STOP for opting out</div>
              </div>
            ) : (
              <div className="text-gray-400 text-center mt-24">Start writing to preview your campaign message here.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Step 2: Pick your recipients ---
function StepRecipients({ tab, setTab }: { tab: string; setTab: (t: string) => void }) {
  // Demo data for contacts
  const contacts = [
    { name: "Adriana", phone: "" },
    { name: "Alejandro", phone: "" },
    { name: "Alexandre Moore shared", phone: "14184552550" },
    { name: "Ana", phone: "" },
    { name: "Andrea", phone: "" },
    { name: "Andres", phone: "" },
    { name: "Arturo", phone: "" },
    { name: "Camila", phone: "" },
    { name: "Carlos", phone: "" },
    { name: "Carmen", phone: "" },
  ];

  return (
    <div className="w-full">
      <div className="mb-2 font-bold text-2xl">Pick your recipients</div>
      <div className="mb-1 text-gray-700 font-medium">Who do you want to send this message to?</div>
      {/* Tabs */}
      <div className="flex border-b border-gray-300 mt-6 mb-4">
        {["Groups", "Contacts", "Add numbers"].map((label, idx) => (
          <button
            key={label}
            className={`px-6 py-2 text-base font-medium border-b-2 transition-colors
              ${tab === label
                ? "border-green-600 text-green-700"
                : "border-transparent text-gray-700"
              }`}
            style={{ minWidth: 0 }}
            onClick={() => setTab(label)}
            type="button"
          >
            {label} {label === "Contacts" ? "(0)" : label === "Groups" ? "(0)" : "(0)"}
          </button>
        ))}
      </div>
      {/* Tab content */}
      {tab === "Groups" && (
        <div>
          <textarea
            className="border border-gray-300 rounded px-3 py-2 w-full mb-4"
            placeholder="Search groups"
            rows={2}
          />
          <div className="bg-gray-50 border border-gray-200 rounded p-4 flex items-center gap-3 mt-2">
            <Users className="w-8 h-8 text-green-700" />
            <div>
              <div className="font-semibold">Easily send targeted messages with groups</div>
              <div className="text-sm text-gray-700">
                Organize your contacts into groups that matter to you – like new customers, industry, or location. Then just add the group to your campaign in a click.
              </div>
            </div>
            <button className="ml-auto text-gray-400 hover:text-gray-700" aria-label="Close" tabIndex={0}>×</button>
          </div>
        </div>
      )}
      {tab === "Contacts" && (
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                className="w-full pl-10 pr-3 py-2 rounded border border-gray-300 text-gray-700 placeholder-gray-500 focus:outline-none"
                placeholder="Search"
                type="text"
                aria-label="Search"
              />
            </div>
            <Button variant="outline" className="border-gray-300 text-green-700 font-medium px-4 py-2 text-base rounded flex items-center gap-2">
              Import <Download className="w-4 h-4 ml-1" />
            </Button>
          </div>
          <table className="w-full text-base border-t border-gray-200">
            <thead>
              <tr>
                <th className="text-left font-medium py-2 px-2">Name</th>
                <th className="text-left font-medium py-2 px-2">Phone number <Info className="w-4 h-4 inline text-gray-400" /></th>
              </tr>
            </thead>
            <tbody>
              {contacts.map((c, i) => (
                <tr key={c.name} className="border-b border-gray-100">
                  <td className="py-2 px-2">
                    <input type="checkbox" className="mr-2" />
                    {c.name}
                  </td>
                  <td className="py-2 px-2">{c.phone || <Info className="w-4 h-4 text-gray-400" />}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex items-center justify-between mt-2 text-sm text-gray-600">
            <span>1 - 10 of 67</span>
            <span>Page 1 of 7</span>
          </div>
        </div>
      )}
      {tab === "Add numbers" && (
        <div>
          <textarea
            className="border border-gray-300 rounded px-3 py-2 w-full min-h-[100px]"
            placeholder="Type or paste in a list of phone numbers separated by a comma, semicolon or new line then press Enter. Don’t worry, we’ll create contacts and handle duplicates for you."
          />
          <div className="text-xs text-gray-500 mt-2">
            Remember, you need to ensure you have expressed permission to send someone an SMS campaign.
          </div>
        </div>
      )}
    </div>
  );
}

// --- Step 3: Finalize your campaign ---
function StepFinalize({ sendTime, setSendTime, skipOpen, setSkipOpen, onlyDuringHours, setOnlyDuringHours }: any) {
  const times = [
    { label: "Now", desc: "Send now" },
    { label: "Today", desc: "10:00 AM" },
    { label: "Today", desc: "12:00 PM" },
    { label: "Today", desc: "4:00 PM" },
    { label: "Custom", desc: "Pick a time" },
  ];
  return (
    <div className="max-w-2xl">
      <div className="mb-2 font-bold text-2xl">Finalize your campaign</div>
      <div className="mb-4 font-medium text-lg">Send your campaign</div>
      <div className="flex gap-4 mb-6">
        {times.map((t, i) => (
          <button
            key={t.label + t.desc}
            className={`flex flex-col items-center justify-center border rounded-lg px-6 py-4 min-w-[110px] transition
              ${sendTime === i ? "bg-green-100 border-green-600 text-green-700 font-bold" : "bg-white border-gray-300 text-black"}
            `}
            onClick={() => setSendTime(i)}
            type="button"
          >
            <span className="text-lg">{t.label}</span>
            <span className="text-xs text-gray-500">{t.desc}</span>
          </button>
        ))}
      </div>
      <div className="mb-2 font-medium text-base flex items-center gap-2">
        Campaign settings <span className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded">Optional</span>
      </div>
      <div className="flex flex-col gap-4">
        <label className="flex items-center gap-3">
          <input type="checkbox" checked={skipOpen} onChange={e => setSkipOpen(e.target.checked)} className="w-5 h-5 accent-green-600" />
          <span>
            <span className="font-medium">Skip contacts with open conversations</span>
            <div className="text-xs text-gray-500">Sending too many messages may cause contacts to unsubscribe</div>
          </span>
        </label>
        <label className="flex items-center gap-3">
          <input type="checkbox" checked={onlyDuringHours} onChange={e => setOnlyDuringHours(e.target.checked)} className="w-5 h-5 accent-green-600" />
          <span>
            <span className="font-medium">Only send during recipients' normal hours</span>
            <div className="text-xs text-gray-500">Messages will only send between 9:00 AM – 8:00 PM in the recipient’s time zone. Campaigns will pause until the next day if needed.</div>
          </span>
        </label>
      </div>
    </div>
  );
}

// --- Step 4: Review and send campaign ---
function StepReview({ name, message }: any) {
  return (
    <div className="flex flex-row gap-12 items-start w-full">
      <div className="flex-1 max-w-xl">
        <div className="mb-2 font-bold text-2xl">You're nearly there. Make sure everything looks good.</div>
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-4">
          <div className="font-bold text-xl mb-2">{name || "New Campaign 8/14/2025"}</div>
          <div className="mb-1 flex items-center gap-2">
            <Phone className="w-4 h-4 text-gray-500" />
            <span className="text-gray-700">From</span>
            <span className="font-medium">+14505008371</span>
          </div>
          <div className="mb-1 flex items-center gap-2">
            <Users className="w-4 h-4 text-gray-500" />
            <span className="text-gray-700">To</span>
            <span className="font-medium">1 recipient</span>
          </div>
          <div className="mb-1 flex items-center gap-2">
            <Clock className="w-4 h-4 text-gray-500" />
            <span className="text-gray-700">Sending</span>
            <span className="font-medium">Thursday, Aug 14, 8:55 AM MDT</span>
          </div>
          <div className="text-xs text-gray-500 mt-4">
            It’s your responsibility to comply with applicable laws, including laws that may require consent before sending a message.
          </div>
        </div>
      </div>
      {/* Phone preview */}
      <div className="flex-1 flex items-start justify-center">
        <div className="bg-black rounded-[28px] shadow-lg" style={{ width: 320, height: 540, position: "relative" }}>
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-16 h-2 bg-gray-300 rounded" />
          <div className="absolute top-8 left-4 right-4 bottom-4 bg-white rounded-[18px] p-6 flex flex-col">
            {message ? (
              <div className="bg-green-50 rounded-lg px-4 py-2 mb-2 text-gray-900 text-base max-w-[220px]">
                GoTo: {message}
                <div className="text-xs text-gray-500 mt-2">Reply STOP for opting out</div>
              </div>
            ) : (
              <div className="text-gray-400 text-center mt-24">Start writing to preview your campaign message here.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Main CampaignCreateFlow ---
export default function CampaignCreateFlow() {
  const [step, setStep] = useState(0);
  const [tab, setTab] = useState("Groups");
  // Form state
  const [name, setName] = useState("New Campaign 8/14/2025");
  const [message, setMessage] = useState("");
  const [sendTime, setSendTime] = useState(0);
  const [skipOpen, setSkipOpen] = useState(true);
  const [onlyDuringHours, setOnlyDuringHours] = useState(true);

  function handleNext() {
    setStep(s => Math.min(3, s + 1));
  }
  function handleBack() {
    setStep(s => Math.max(0, s - 1));
  }

  return (
    <div className="w-full min-h-screen bg-white flex flex-col">
      <div className="px-12 pt-8 pb-2">
        <input
          className="border border-gray-300 rounded px-3 py-2 text-lg font-semibold mb-2 w-full max-w-xs"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <Stepper step={step} />
      </div>
      <div className="flex-1 px-12 py-2">
        {step === 0 && (
          <StepWriteMessage name={name} setName={setName} message={message} setMessage={setMessage} />
        )}
        {step === 1 && (
          <StepRecipients tab={tab} setTab={setTab} />
        )}
        {step === 2 && (
          <StepFinalize
            sendTime={sendTime}
            setSendTime={setSendTime}
            skipOpen={skipOpen}
            setSkipOpen={setSkipOpen}
            onlyDuringHours={onlyDuringHours}
            setOnlyDuringHours={setOnlyDuringHours}
          />
        )}
        {step === 3 && (
          <StepReview name={name} message={message} />
        )}
      </div>
      {/* Footer actions */}
      <div className="w-full border-t border-gray-200 px-12 py-4 flex items-center justify-between bg-white">
        <Button variant="outline" className="border-green-700 text-green-700 font-medium px-6 py-2 rounded" type="button">
          Cancel
        </Button>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="border-gray-300 text-black font-medium px-6 py-2 rounded" type="button">
            Save draft
          </Button>
          {step > 0 && (
            <Button variant="outline" className="border-green-700 text-green-700 font-medium px-6 py-2 rounded" type="button" onClick={handleBack}>
              Back
            </Button>
          )}
          {step < 3 ? (
            <Button className="bg-black text-white font-medium px-6 py-2 rounded" type="button" onClick={handleNext}>
              Next
            </Button>
          ) : (
            <Button className="bg-black text-white font-medium px-6 py-2 rounded" type="button">
              Send campaign
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}