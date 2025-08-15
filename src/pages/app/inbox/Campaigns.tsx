import React, { useState } from "react";
import { Plus, FileText, Search, ChevronDown, Calendar, MessageSquare, MoreVertical, Check, Inbox, Phone, Link as LinkIcon, Code, HelpCircle, Paperclip, Smile, ChevronUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate, Routes, Route, Navigate, useParams, useLocation, Link } from "react-router-dom";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";

// --- Campaign type ---
type Campaign = {
  id: string;
  title: string;
  message: string;
  date: Date;
  status: string;
  from: string;
  currentStep?: string; // "message" | "recipients" | "schedule" | "review"
  saved?: boolean; // true if user hit Save draft
};

// --- Helper to group campaigns by month/year ---
function groupCampaignsByMonth(campaigns: Campaign[]) {
  const groups: Record<string, Campaign[]> = {};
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
const GREEN = "#1b8756";
const TOPBAR_HEIGHT = 46; // px, matches your layout's top bar

// --- Demo inbox/number data for the custom popover ---
const FROM_NUMBER_GROUPS = [
  {
    label: "Email Inbox",
    numbers: [
      { display: "+1 438 700 6361", value: "+14387006361" },
      { display: "+1 438 700 6362", value: "+14387006362" },
      { display: "+1 450 500 8371", value: "+14505008371" },
    ],
  },
  {
    label: "Héli Chat Queue OLD",
    numbers: [
      { display: "+1 438 700 6367", value: "+14387006367" },
    ],
  },
];

// --- New CampaignCreateHeader component ---
const STEPS = [
  { key: "message", label: "Write your message" },
  { key: "recipients", label: "Pick your recipients" },
  { key: "schedule", label: "Finalize your campaign" },
  { key: "review", label: "Review and send campaign" },
];

function CampaignCreateHeader({
  campaign,
  setCampaigns,
  currentStep,
}: {
  campaign: Campaign;
  setCampaigns: React.Dispatch<React.SetStateAction<Campaign[]>>;
  currentStep: "message" | "recipients" | "schedule" | "review";
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(campaign.title);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const currentStepIndex = STEPS.findIndex(s => s.key === currentStep);

  const handleTitleSave = () => {
    setIsEditing(false);
    if (title.trim() === "") {
        // Reset to original if empty
        setTitle(campaign.title);
        return;
    }
    setCampaigns(prev =>
      prev.map(c => (c.id === campaign.id ? { ...c, title: title.trim() } : c))
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleTitleSave();
    } else if (e.key === "Escape") {
      setTitle(campaign.title);
      setIsEditing(false);
    }
  };

  React.useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.select();
    }
  }, [isEditing]);

  return (
    <div className="px-8 pt-8 pb-8 bg-white border-b border-gray-200">
      <div className="w-full">
        {isEditing ? (
          <input
            ref={inputRef}
            value={title}
            onChange={e => setTitle(e.target.value)}
            onBlur={handleTitleSave}
            onKeyDown={handleKeyDown}
            className="text-xl font-semibold border border-gray-300 rounded px-3 py-2 mb-6 w-auto"
            style={{ minWidth: '300px', minHeight: '44px' }}
          />
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="text-xl font-semibold border border-transparent rounded px-3 py-2 mb-6 hover:bg-gray-50 hover:border-gray-300"
            style={{ minWidth: '300px', minHeight: '44px', textAlign: 'left' }}
          >
            {campaign.title}
          </button>
        )}

        <div className="w-full">
          <div className="flex items-center w-full space-x-2">
            {STEPS.map((_, index) => (
              <div
                key={index}
                className={`h-1 flex-1 rounded-full ${index < currentStepIndex ? 'bg-[#1b8756]' : index === currentStepIndex ? 'bg-[#1b8756]' : 'bg-gray-200'}`}
              />
            ))}
          </div>
          <div className="flex w-full mt-2">
            {STEPS.map((step, index) => (
              <div key={step.key} className="flex items-center gap-2" style={{ flex: 1 }}>
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                    index <= currentStepIndex
                      ? "bg-[#1b8756] text-white"
                      : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {index + 1}
                </div>
                <div
                  className={`text-sm ${
                    index <= currentStepIndex ? "text-black font-semibold" : "text-gray-500"
                  }`}
                >
                  {step.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// --- PhoneMockup component ---
function PhoneMockup({ message }: { message: string }) {
  const messageLines = [
    `GoTo: ${message}`,
    "Reply STOP for opting out",
  ];

  return (
    <div className="flex items-center justify-center w-full py-6">
      <div
        className="relative"
        style={{
          width: 320,
          height: 540,
          background: "#000",
          borderRadius: 28,
          boxShadow: "0 8px 32px 0 rgba(60,60,60,0.18), 0 1.5px 4px 0 rgba(60,60,60,0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Camera dot */}
        <div
          style={{
            position: "absolute",
            top: 12,
            left: "50%",
            transform: "translateX(-50%)",
            width: 16,
            height: 4,
            borderRadius: 2,
            background: "#222",
            opacity: 0.18,
          }}
        />
        {/* Screen */}
        <div
          className="absolute"
          style={{
            top: 24,
            left: 12,
            right: 12,
            bottom: 16,
            background: "#fff",
            borderRadius: 18,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            padding: "24px 16px",
          }}
        >
          {message ? (
            <div
              style={{
                background: "#eaf6f2",
                borderRadius: 14,
                padding: "14px 16px",
                fontSize: 16,
                color: "#111",
                marginBottom: 0,
                minWidth: 0,
                maxWidth: 240,
                wordBreak: "break-word",
                boxShadow: "0 1px 4px 0 rgba(60,60,60,0.04)",
              }}
            >
              {messageLines.map((line, i) => (
                <div key={i} style={{ marginBottom: i < messageLines.length - 1 ? 10 : 0 }}>{line}</div>
              ))}
            </div>
          ) : (
            <div className="text-center w-full text-gray-500 mt-16">
              Start writing to preview your campaign message here.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// --- CampaignCreateFooter component ---
function CampaignCreateFooter({
  onCancel,
  onBack,
  onNext,
  onSaveDraft,
  showBack = true,
  showNext = true,
  nextDisabled = false,
  backDisabled = false,
  sendButton = false,
  onSend,
}: {
  onCancel?: () => void;
  onBack?: () => void;
  onNext?: () => void;
  onSaveDraft?: () => void;
  showBack?: boolean;
  showNext?: boolean;
  nextDisabled?: boolean;
  backDisabled?: boolean;
  sendButton?: boolean;
  onSend?: () => void;
}) {
  return (
    <div
      className="sticky bottom-0 left-0 right-0 bg-white z-30 w-full"
      style={{
        borderTop: "1px solid #cfd8dc",
        minHeight: 72,
        boxShadow: "0 0.5px 0 0 #e5e7eb",
        paddingLeft: 0,
        paddingRight: 0,
        paddingTop: 18,
        paddingBottom: 18,
      }}
    >
      <div className="flex items-center justify-between w-full px-8">
        {/* Left: Cancel */}
        <div>
          <button
            type="button"
            className="px-5 py-2 rounded border border-gray-300 bg-white text-[17px] font-semibold"
            style={{
              color: GREEN,
              borderColor: "#b2dfdb",
              minWidth: 100,
              transition: "background 0.15s, color 0.15s",
            }}
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
        {/* Right: Save draft, Back, Next/Send */}
        <div className="flex items-center gap-2">
          <button
            className="text-base font-semibold mr-4"
            style={{ color: "#111" }}
            type="button"
            onClick={onSaveDraft}
          >
            Save draft
          </button>
          {showBack && (
            <button
              type="button"
              className="px-5 py-2 rounded border border-gray-300 bg-white text-[17px] font-semibold"
              style={{
                color: "#888",
                background: backDisabled ? "#f5f5f5" : "#fff",
                cursor: backDisabled ? "not-allowed" : "pointer",
                opacity: backDisabled ? 0.6 : 1,
                minWidth: 100,
                borderColor: "#cfd8dc",
                transition: "background 0.15s, color 0.15s",
              }}
              onClick={onBack}
              disabled={backDisabled}
            >
              Back
            </button>
          )}
          {sendButton ? (
            <button
              type="button"
              className="px-7 py-2 rounded text-[17px] font-semibold"
              style={{
                background: "#111",
                color: "#fff",
                minWidth: 140,
                border: "none",
                cursor: "pointer",
                transition: "background 0.15s, color 0.15s",
                fontWeight: 700,
                fontSize: 18,
              }}
              onClick={onSend}
            >
              Send campaign
            </button>
          ) : showNext ? (
            <button
              type="button"
              className="px-5 py-2 rounded text-[17px] font-semibold"
              style={{
                background: nextDisabled ? "#e0e0e0" : "#111",
                color: nextDisabled ? "#888" : "#fff",
                minWidth: 100,
                border: "none",
                cursor: nextDisabled ? "not-allowed" : "pointer",
                opacity: nextDisabled ? 0.7 : 1,
                transition: "background 0.15s, color 0.15s",
              }}
              onClick={onNext}
              disabled={nextDisabled}
            >
              Next
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}

// --- CampaignCreateLayout: sticky footer in view, not window ---
function CampaignCreateLayout({
  header,
  children,
  footer,
}: {
  header?: React.ReactNode;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <div className="flex flex-col h-full min-h-0 w-full bg-white" style={{ height: `calc(100vh - ${TOPBAR_HEIGHT}px)` }}>
      {header}
      <div className="flex-1 min-h-0 overflow-y-auto">
        <div className="w-full">{children}</div>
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
  // Find campaign by id
  const campaign = campaigns.find(c => c.id === id);

  // Step order for navigation
  const steps = ["message", "recipients", "schedule", "review"];
  const stepIdx = steps.indexOf(step);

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

  // Placeholder content for each step
  let content = null;
  if (step === "message") {
    content = <MessageStep campaign={campaign} setCampaigns={setCampaigns} />;
  } else if (step === "recipients") {
    content = <div className="p-8"><h1 className="text-3xl font-bold mb-2">2. Recipients</h1><div className="text-lg text-gray-700">Select recipients for your campaign.</div></div>;
  } else if (step === "schedule") {
    content = <div className="p-8"><h1 className="text-3xl font-bold mb-2">3. Schedule</h1><div className="text-lg text-gray-700">Schedule your campaign.</div></div>;
  } else if (step === "review") {
    content = <div className="p-8"><h1 className="text-3xl font-bold mb-2">4. Review</h1><div className="text-lg text-gray-700">Review and send your campaign.</div></div>;
  }

  return (
    <CampaignCreateLayout
      header={<CampaignCreateHeader campaign={campaign} setCampaigns={setCampaigns} currentStep={step} />}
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

// --- Message Step Content ---
function MessageStep({ campaign, setCampaigns }: { campaign: Campaign; setCampaigns: React.Dispatch<React.SetStateAction<Campaign[]>> }) {
  const [from, setFrom] = useState(campaign.from || FROM_NUMBER_GROUPS[0].numbers[2].value);
  const [message, setMessage] = useState(campaign.message);
  const [saveTemplate, setSaveTemplate] = useState(false);
  const [fromOpen, setFromOpen] = useState(false);

  const handleMessageChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
    setCampaigns(prev => prev.map(c => c.id === campaign.id ? { ...c, message: e.target.value } : c));
  };

  const handleFromChange = (value: string) => {
    setFrom(value);
    setCampaigns(prev => prev.map(c => c.id === campaign.id ? { ...c, from: value } : c));
    setFromOpen(false);
  };

  const selectedNumber = [...FROM_NUMBER_GROUPS[0].numbers, ...FROM_NUMBER_GROUPS[1].numbers].find(n => n.value === from);
  const selectedInbox = FROM_NUMBER_GROUPS.find(g => g.numbers.some(n => n.value === from));

  return (
    <div className="flex items-center justify-center px-8 py-12">
      <div className="flex items-start gap-4">
        {/* Left Column: Editor */}
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-bold">Write your message</h2>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">From</label>
            <Popover open={fromOpen} onOpenChange={setFromOpen}>
              <PopoverTrigger asChild>
                <button
                  className="w-full flex items-center justify-between border border-gray-300 rounded px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-200"
                >
                  <span className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-500" />
                    {selectedInbox?.label} {selectedNumber?.display}
                  </span>
                  {fromOpen ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
                </button>
              </PopoverTrigger>
              <PopoverContent align="start" className="p-0 w-[--radix-popover-trigger-width]">
                {FROM_NUMBER_GROUPS.map(group => (
                  <div key={group.label} className="p-2">
                    <div className="px-2 py-1 text-xs font-semibold text-gray-500">{group.label}</div>
                    {group.numbers.map(num => (
                      <button
                        key={num.value}
                        className="w-full text-left flex items-center gap-2 px-2 py-1.5 rounded hover:bg-gray-100"
                        onClick={() => handleFromChange(num.value)}
                      >
                        <Phone className="w-4 h-4 text-gray-500" />
                        {num.display}
                        {num.value === FROM_NUMBER_GROUPS[0].numbers[2].value && <span className="ml-auto text-xs text-gray-500">My default</span>}
                      </button>
                    ))}
                  </div>
                ))}
                <div className="border-t border-gray-200 p-2">
                  <button className="w-full text-left px-2 py-1.5 text-green-700 hover:bg-gray-100 rounded">Manage numbers</button>
                </div>
              </PopoverContent>
            </Popover>
          </div>
          <div className="border border-gray-300 rounded-lg flex flex-col">
            <div className="p-3">
              <textarea
                className="w-full border-0 outline-none resize-none text-base flex-1"
                rows={5}
                placeholder="Craft a personal, engaging message for your campaign. Remember, shorter is better!"
                value={message}
                onChange={handleMessageChange}
              />
              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center gap-2 text-gray-500">
                  <button className="p-1 rounded hover:bg-gray-100"><FileText className="w-4 h-4 text-green-700" /></button>
                  <button className="p-1 rounded hover:bg-gray-100"><LinkIcon className="w-4 h-4 text-green-700" /></button>
                  <button className="p-1 rounded hover:bg-gray-100"><Code className="w-4 h-4 text-green-700" /></button>
                  <button className="p-1 rounded hover:bg-gray-100"><HelpCircle className="w-4 h-4 text-green-700" /></button>
                  <button className="p-1 rounded hover:bg-gray-100"><Paperclip className="w-4 h-4 text-green-700" /></button>
                </div>
                <button className="p-1 rounded hover:bg-gray-100"><Smile className="w-5 h-5 text-gray-500" /></button>
              </div>
            </div>
            <div className="bg-gray-50 p-3 rounded-b-lg border-t border-gray-300">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="save-template"
                    checked={saveTemplate}
                    onChange={e => setSaveTemplate(e.target.checked)}
                    className="w-4 h-4 accent-green-600"
                  />
                  <label htmlFor="save-template">Save as a campaign template</label>
                </div>
                <div className="flex items-center gap-2 text-gray-500">
                  <span>{message.length} characters</span>
                  <span>·</span>
                  <span>1 credit</span>
                  <HelpCircle className="w-4 h-4" />
                  <Badge className="bg-green-100 text-green-700 border border-green-200">SMS</Badge>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 p-3 rounded-lg flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <LinkIcon className="w-4 h-4 text-gray-500" />
              <span>Insert a link and track to see how often it's visited.</span>
            </div>
            <div className="flex items-center gap-2">
              <span>1 of 5</span>
              <button>&lt;</button>
              <button>&gt;</button>
            </div>
          </div>
        </div>
        {/* Right Column: Phone Preview */}
        <div className="ml-4">
          <PhoneMockup message={message} />
        </div>
      </div>
    </div>
  );
}

// --- Main Campaigns List Page ---
function CampaignsListPage({
  campaigns,
  setCampaigns,
}: {
  campaigns: Campaign[];
  setCampaigns: React.Dispatch<React.SetStateAction<Campaign[]>>;
}) {
  const [tab, setTab] = useState<"campaigns" | "templates">("campaigns");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("Any");
  const [statusOpen, setStatusOpen] = useState(false);

  // --- Custom popover state for From filter ---
  const [fromPopoverOpen, setFromPopoverOpen] = useState(false);
  const [from, setFrom] = useState("All numbers");

  const navigate = useNavigate();

  // Filtered campaigns
  let filtered = campaigns;
  if (status !== "Any") filtered = filtered.filter(c => c.status === status);
  if (from !== "All numbers") filtered = filtered.filter(c => c.from === from);
  if (search.trim()) {
    filtered = filtered.filter(
      c =>
        c.title.toLowerCase().includes(search.toLowerCase()) ||
        c.message.toLowerCase().includes(search.toLowerCase())
    );
  }

  const grouped = groupCampaignsByMonth(filtered);

  // Helper: format date for display
  function formatDate(date: Date) {
    return date.toLocaleString(undefined, {
      weekday: "long",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZoneName: "short",
    });
  }

  // Handler for "Create campaign" button
  function handleCreateCampaign() {
    const today = new Date();
    const formattedDate = `${today.getMonth() + 1}/${today.getDate()}/${today.getFullYear()}`;
    // Generate a new ID (incremental for demo)
    const newId = (Math.max(0, ...campaigns.map(c => Number(c.id) || 0)) + 1).toString();
    const newCampaign: Campaign = {
      id: newId,
      title: `New Campaign ${formattedDate}`,
      message: "",
      date: new Date(),
      status: "Draft",
      from: "",
      currentStep: "message",
      saved: false,
    };
    setCampaigns(prev => [...prev, newCampaign]);
    navigate(`/app/inbox/campaigns/${newId}/message`);
  }

  // Handler for clicking a campaign in the list
  function handleCampaignClick(c: Campaign) {
    if (c.status === "Draft") {
      // Go to last incomplete step or first step
      const step = c.currentStep || "message";
      navigate(`/app/inbox/campaigns/${c.id}/${step}`);
    } else {
      // Always go to overview page for non-draft
      navigate(`/app/inbox/campaigns/${c.id}`);
    }
  }

  // --- Custom popover for From filter ---
  function renderFromPopover() {
    return (
      <Popover open={fromPopoverOpen} onOpenChange={setFromPopoverOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            className="flex items-center justify-between min-w-[180px] px-3 py-1.5 rounded border border-gray-300 bg-white text-black text-base font-medium focus:outline-none"
            style={{
              fontWeight: 500,
              fontSize: 15,
              boxShadow: "none",
              transition: "border-color 0.15s, box-shadow 0.15s",
              minHeight: 40,
            }}
            aria-haspopup="listbox"
            aria-expanded={fromPopoverOpen}
          >
            <span>{from}</span>
            <ChevronDown className="w-4 h-4 ml-2 text-gray-700" />
          </button>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          className="p-0 min-w-[320px] rounded-2xl shadow-2xl border border-gray-100 bg-white"
          style={{
            marginTop: 4,
            padding: 0,
            boxShadow: "0 8px 32px 0 rgba(60,60,60,0.18), 0 1.5px 4px 0 rgba(60,60,60,0.08)",
            borderRadius: 16,
            overflow: "hidden",
          }}
        >
          <div className="py-2 px-4 text-base font-semibold text-gray-900">All numbers</div>
          <div className="border-t border-gray-200 my-1" />
          {/* First group */}
          <div className="px-4 py-2">
            <div className="flex items-center gap-2 mb-1">
              <Inbox className="w-4 h-4 text-black" />
              <span className="font-semibold text-black text-base">Email Inbox</span>
            </div>
            {FROM_NUMBER_GROUPS[0].numbers.map(num => (
              <button
                key={num.value}
                className="w-full text-left px-0 py-1 text-base text-gray-900 hover:bg-gray-100 rounded transition"
                style={{ fontWeight: 400, fontSize: 15 }}
                onClick={() => {
                  setFrom(num.value);
                  setFromPopoverOpen(false);
                }}
                tabIndex={0}
                type="button"
              >
                <span className="font-mono">{num.display}</span>
                <span className="mx-1 text-gray-400">·</span>
                <span className="font-mono text-gray-400">{num.value}</span>
              </button>
            ))}
          </div>
          <div className="border-t border-gray-200 my-1" />
          {/* Second group */}
          <div className="px-4 py-2">
            <div className="flex items-center gap-2 mb-1">
              <Inbox className="w-4 h-4 text-black" />
              <span className="font-semibold text-black text-base">Héli Chat Queue OLD</span>
            </div>
            {FROM_NUMBER_GROUPS[1].numbers.map(num => (
              <button
                key={num.value}
                className="w-full text-left px-0 py-1 text-base text-gray-900 hover:bg-gray-100 rounded transition"
                style={{ fontWeight: 400, fontSize: 15 }}
                onClick={() => {
                  setFrom(num.value);
                  setFromPopoverOpen(false);
                }}
                tabIndex={0}
                type="button"
              >
                <span className="font-mono">{num.display}</span>
                <span className="mx-1 text-gray-400">·</span>
                <span className="font-mono text-gray-400">{num.value}</span>
              </button>
            ))}
          </div>
        </PopoverContent>
      </Popover>
    );
  }

  return (
    <div
      className="flex flex-col min-h-0 h-full w-full bg-white"
      style={{
        maxHeight: `calc(100vh - ${TOPBAR_HEIGHT}px)`,
        height: `calc(100vh - ${TOPBAR_HEIGHT}px)`,
      }}
    >
      {/* Sticky header area */}
      <div
        className="z-10 w-full"
        style={{
          position: "sticky",
          top: 0,
          background: "#fff",
          boxShadow: "0 1px 0 0 #e5e7eb",
        }}
      >
        {/* Header row */}
        <div className="flex items-center justify-between pt-8 pb-2 px-8 bg-white w-full">
          <h1 className="text-2xl font-bold">Campaigns</h1>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="border-gray-300 text-black font-medium px-4 py-2 text-base rounded">
              Create template
            </Button>
            <button
              type="button"
              className="flex items-center gap-2 px-4 py-2 text-base font-semibold border"
              style={{
                borderColor: GREEN,
                color: GREEN,
                background: "#fff",
                borderRadius: 6,
                fontWeight: 600,
                height: "40px",
                lineHeight: "24px",
                paddingTop: "0.5rem",
                paddingBottom: "0.5rem",
              }}
              onClick={handleCreateCampaign}
            >
              <Plus className="w-5 h-5" style={{ color: GREEN }} />
              Create campaign
            </button>
          </div>
        </div>
        {/* Stats cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 px-8 mb-4 bg-white w-full">
          <div className="bg-white border border-gray-200 rounded-lg px-6 py-4 flex flex-col">
            <span className="text-xs text-gray-500 font-medium mb-1">Scheduled campaigns</span>
            <span className="text-3xl font-bold text-black">0</span>
            <span className="text-xs text-gray-500 mt-1">in next 30 days</span>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg px-6 py-4 flex flex-col">
            <span className="text-xs text-gray-500 font-medium mb-1">Recent campaigns</span>
            <span className="text-3xl font-bold text-black">0</span>
            <span className="text-xs text-gray-500 mt-1">in last 30 days</span>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg px-6 py-4 flex flex-col">
            <span className="text-xs text-gray-500 font-medium mb-1">Conversations started</span>
            <span className="text-3xl font-bold text-black">0</span>
            <span className="text-xs text-gray-500 mt-1">in last 30 days</span>
          </div>
        </div>
        {/* Tabs */}
        <div className="flex items-center border-b border-gray-200 px-8 bg-white w-full">
          <button
            className={`text-base font-medium px-0 py-3 mr-8 border-b-2 transition-colors ${
              tab === "campaigns"
                ? "border-black text-black"
                : "border-transparent text-gray-500"
            }`}
            onClick={() => setTab("campaigns")}
          >
            Campaigns
          </button>
          <button
            className={`text-base font-medium px-0 py-3 border-b-2 transition-colors ${
              tab === "templates"
                ? "border-black text-black"
                : "border-transparent text-gray-500"
            }`}
            onClick={() => setTab("templates")}
          >
            Templates
          </button>
        </div>
        {/* Filters and search */}
        {tab === "campaigns" && (
          <div className="flex items-center justify-between gap-4 px-8 py-3 border-b border-gray-200 bg-white w-full">
            <div className="relative w-72 flex-shrink-0">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <Search className="w-5 h-5" />
              </span>
              <input
                className="w-full pl-10 pr-3 py-2 rounded bg-gray-100 text-gray-700 placeholder-gray-500 focus:outline-none focus:bg-gray-100 border-0 shadow-none"
                placeholder="Search campaigns"
                value={search}
                onChange={e => setSearch(e.target.value)}
                type="text"
                aria-label="Search"
                style={{ fontSize: 16 }}
              />
            </div>
            <div className="flex items-center gap-2 ml-auto">
              <span className="text-sm text-gray-700 font-medium">Status</span>
              {/* Custom dropdown */}
              <Popover open={statusOpen} onOpenChange={setStatusOpen}>
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    className="flex items-center justify-between min-w-[120px] px-3 py-1 rounded border border-gray-300 bg-white text-black text-base font-medium focus:outline-none"
                    style={{
                      fontWeight: 500,
                      fontSize: 15,
                      boxShadow: "none",
                      transition: "border-color 0.15s, box-shadow 0.15s",
                    }}
                    aria-haspopup="listbox"
                    aria-expanded={statusOpen}
                  >
                    <span>{status}</span>
                    <ChevronDown className="w-4 h-4 ml-2 text-gray-700" />
                  </button>
                </PopoverTrigger>
                <PopoverContent
                  align="start"
                  className="p-0 min-w-[180px] rounded-lg shadow-2xl border border-gray-100 bg-white"
                  style={{
                    marginTop: 4,
                    padding: 0,
                    boxShadow: "0 8px 32px 0 rgba(60,60,60,0.18), 0 1.5px 4px 0 rgba(60,60,60,0.08)",
                  }}
                >
                  <ul className="py-1" role="listbox">
                    {statusOptions.map(opt => (
                      <li key={opt}>
                        <button
                          type="button"
                          className={`w-full text-left px-5 py-2 text-base font-normal transition-colors ${
                            status === opt
                              ? "bg-[#f5fafd] font-semibold"
                              : "hover:bg-gray-100"
                          }`}
                          style={{
                            fontWeight: status === opt ? 600 : 400,
                            color: "#111",
                            fontSize: 15,
                            border: "none",
                            outline: "none",
                            cursor: "pointer",
                          }}
                          onClick={() => {
                            setStatus(opt);
                            setStatusOpen(false);
                          }}
                          role="option"
                          aria-selected={status === opt}
                        >
                          <span className="flex items-center">
                            {status === opt && (
                              <Check className="w-4 h-4 text-[#316be8] mr-2" />
                            )}
                            {opt}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </PopoverContent>
              </Popover>
              <span className="text-sm text-gray-700 font-medium ml-4">From</span>
              {renderFromPopover()}
            </div>
          </div>
        )}
      </div>
      {/* Campaigns list: sticky/scrollable area */}
      <div className="flex-1 min-h-0 overflow-y-auto px-8 py-0 bg-white">
        {tab === "campaigns" ? (
          grouped.length === 0 ? (
            <div className="py-12 text-center text-gray-500 border-b">
              You haven't sent any campaigns this month.{" "}
              <button className="text-black underline font-medium">Create a campaign</button>
            </div>
          ) : (
            grouped.map(([month, items]) => (
              <div key={month} className="mb-2">
                <div className="text-xs text-gray-500 font-semibold mt-8 mb-2">{month}</div>
                <div className="w-full border-b border-gray-200 mb-2" />
                <div className="flex flex-col gap-0">
                  {items
                    .sort((a, b) => b.date.getTime() - a.date.getTime())
                    .map(c => (
                      <div
                        key={c.id}
                        className="relative border-b border-transparent transition-colors duration-150"
                        style={{ minHeight: 60 }}
                      >
                        <button
                          className={`
                            group w-full text-left rounded-2xl px-8 py-5 flex flex-col gap-1
                            bg-white
                            transition-colors duration-150
                            hover:bg-gray-100
                            focus:bg-gray-100
                            relative
                          `}
                          style={{
                            minHeight: 60,
                            outline: "none",
                            border: "none",
                            boxShadow: "none",
                            position: "relative",
                          }}
                          tabIndex={0}
                          onClick={() => handleCampaignClick(c)}
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-semibold text-base text-black">{c.title}</span>
                            <Badge
                              variant={c.status === "Draft" ? "secondary" : "default"}
                              className={`ml-2 px-2 py-0.5 text-xs font-semibold rounded-full ${
                                c.status === "Draft"
                                  ? "bg-gray-200 text-gray-700 border border-gray-300"
                                  : c.status === "Sent"
                                  ? "bg-green-100 text-green-700 border border-green-200"
                                  : c.status === "Paused"
                                  ? "bg-yellow-100 text-yellow-700 border border-yellow-200"
                                  : c.status === "Scheduled"
                                  ? "bg-blue-100 text-blue-700 border border-blue-200"
                                  : c.status === "Sending"
                                  ? "bg-purple-100 text-purple-700 border border-purple-200"
                                  : c.status === "Canceled"
                                  ? "bg-red-100 text-red-700 border border-red-200"
                                  : "bg-gray-100 text-gray-700 border border-gray-200"
                              }`}
                            >
                              {c.status}
                            </Badge>
                          </div>
                          <div className="text-sm text-gray-800">{c.message}</div>
                          <div className="flex items-center gap-4 text-xs text-gray-500 mt-1">
                            <Calendar className="w-4 h-4 mr-1" />
                            {formatDate(c.date)}
                            {c.from && (
                              <>
                                <MessageSquare className="w-4 h-4 ml-4 mr-1" />
                                <span className="font-mono">{c.from}</span>
                              </>
                            )}
                          </div>
                          {/* 3-dot icon, only visible on hover/focus, clickable, top right */}
                          <span
                            className={`
                              absolute top-4 right-6 z-10
                              opacity-0 group-hover:opacity-100 group-focus:opacity-100
                              transition-opacity
                              bg-white
                              rounded-full
                              p-1
                              hover:bg-gray-200
                              active:bg-gray-300
                            `}
                            style={{
                              cursor: "pointer",
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                            tabIndex={0}
                            onClick={e => {
                              e.stopPropagation();
                              // Placeholder for 3-dot menu action
                            }}
                            aria-label="More options"
                          >
                            <MoreVertical className="w-5 h-5 text-black" />
                          </span>
                        </button>
                      </div>
                    ))}
                </div>
              </div>
            ))
          )
        ) : (
          <div className="py-12 text-center text-gray-500">
            No templates yet.
          </div>
        )}
      </div>
    </div>
  );
}

// --- Main Export: Handles routing for campaign wizard steps ---
export default function CampaignsPageRoutes() {
  // Initial campaigns (moved from static export)
  const [campaigns, setCampaigns] = useState<Campaign[]>([
    {
      id: "1",
      title: "New Campaign 6/27/2025",
      message: "kk",
      date: new Date("2025-06-27T12:03:00-06:00"),
      status: "Draft",
      from: "+14387006367",
      currentStep: "message",
      saved: true,
    },
    {
      id: "2",
      title: "Sandeep Campaign 2025-04-02",
      message: "test 1",
      date: new Date("2025-04-02T07:47:00-06:00"),
      status: "Draft",
      from: "+14387006367",
      currentStep: "message",
      saved: true,
    },
    {
      id: "3",
      title: "Campaign from recipients",
      message: "Testing once more",
      date: new Date("2025-03-12T12:05:00-06:00"),
      status: "Sent",
      from: "+14387006367",
      currentStep: "review",
      saved: true,
    },
    {
      id: "4",
      title: "New Campaign 3/12/2025",
      message: "Hello",
      date: new Date("2025-03-12T12:05:00-06:00"),
      status: "Sent",
      from: "+14387006367",
      currentStep: "review",
      saved: true,
    },
    {
      id: "5",
      title: "Paused Campaign",
      message: "Paused message",
      date: new Date("2025-02-10T10:00:00-06:00"),
      status: "Paused",
      from: "+14387006367",
      currentStep: "review",
      saved: true,
    },
    {
      id: "6",
      title: "Scheduled Campaign",
      message: "Scheduled message",
      date: new Date("2025-02-15T10:00:00-06:00"),
      status: "Scheduled",
      from: "+14387006367",
      currentStep: "review",
      saved: true,
    },
    {
      id: "7",
      title: "Sending Campaign",
      message: "Sending message",
      date: new Date("2025-02-16T10:00:00-06:00"),
      status: "Sending",
      from: "+14387006367",
      currentStep: "review",
      saved: true,
    },
    {
      id: "8",
      title: "Canceled Campaign",
      message: "Canceled message",
      date: new Date("2025-02-17T10:00:00-06:00"),
      status: "Canceled",
      from: "+14387006367",
      currentStep: "review",
      saved: true,
    },
  ]);

  return (
    <Routes>
      <Route path="/" element={<CampaignsListPage campaigns={campaigns} setCampaigns={setCampaigns} />} />
      <Route path=":id/message" element={<CampaignStepPage campaigns={campaigns} setCampaigns={setCampaigns} step="message" />} />
      <Route path=":id/recipients" element={<CampaignStepPage campaigns={campaigns} setCampaigns={setCampaigns} step="recipients" />} />
      <Route path=":id/schedule" element={<CampaignStepPage campaigns={campaigns} setCampaigns={setCampaigns} step="schedule" />} />
      <Route path=":id/review" element={<CampaignStepPage campaigns={campaigns} setCampaigns={setCampaigns} step="review" />} />
      {/* Redirects for legacy or mistyped URLs */}
      <Route path="create/message" element={<Navigate to="/" replace />} />
      <Route path="create/recipients" element={<Navigate to="/" replace />} />
      <Route path="create/schedule" element={<Navigate to="/" replace />} />
      <Route path="create/review" element={<Navigate to="/" replace />} />
      <Route path="recipients" element={<Navigate to="/" replace />} />
      <Route path="schedule" element={<Navigate to="/" replace />} />
      <Route path="review" element={<Navigate to="/" replace />} />
    </Routes>
  );
}