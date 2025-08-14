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
// (all other code remains as in the previous version, including the main export default function)


// Helper to group campaigns by month/year
function groupCampaignsByMonth(campaigns: typeof campaigns) {
  const groups: Record<string, typeof campaigns> = {};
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
const fromOptions = ["All numbers", "+1 438 700 6367"];
const GREEN = "#1b8756";
const TOPBAR_HEIGHT = 46; // px, matches your layout's top bar

// --- CampaignCreateFooter component ---
function CampaignCreateFooter({
  onCancel,
  onBack,
  onNext,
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
  showBack?: boolean;
  showNext?: boolean;
  nextDisabled?: boolean;
  backDisabled?: boolean;
  sendButton?: boolean;
  onSend?: () => void;
}) {
  return (
    <div
      className="sticky bottom-0 left-0 right-0 bg-white z-30"
      style={{
        borderTop: "1px solid #cfd8dc",
        minHeight: 72,
        boxShadow: "0 0.5px 0 0 #e5e7eb",
        paddingLeft: 24,
        paddingRight: 24,
        paddingTop: 18,
        paddingBottom: 18,
      }}
    >
      <div className="flex items-center justify-between w-full max-w-5xl mx-auto">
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
          <span className="text-base font-semibold mr-4" style={{ color: "#111" }}>
            Save draft
          </span>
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

// --- Blank pages for campaign creation steps ---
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
      {/* Blank content for now */}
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
      {/* Blank content for now */}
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
      {/* Blank content for now */}
    </CampaignCreateLayout>
  );
}

// --- Main Campaigns List Page ---
function CampaignsListPage() {
  const [tab, setTab] = useState<"campaigns" | "templates">("campaigns");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("Any");
  const [statusOpen, setStatusOpen] = useState(false);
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
        className="z-10"
        style={{
          position: "sticky",
          top: 0,
          background: "#fff",
          boxShadow: "0 1px 0 0 #e5e7eb",
        }}
      >
        {/* Header row */}
        <div className="flex items-center justify-between pt-8 pb-2 px-8 bg-white">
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
              onClick={() => navigate("create/message")}
            >
              <Plus className="w-5 h-5" style={{ color: GREEN }} />
              Create campaign
            </button>
          </div>
        </div>
        {/* Stats cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 px-8 mb-4 bg-white">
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
        <div className="flex items-center border-b border-gray-200 px-8 bg-white">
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
          <div className="flex items-center justify-between gap-4 px-8 py-3 border-b border-gray-200 bg-white">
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
              <select
                className="border border-gray-300 rounded px-2 py-1 text-sm bg-white text-gray-900"
                value={from}
                onChange={e => setFrom(e.target.value)}
              >
                {fromOptions.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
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
                          onClick={() => navigate(`/app/inbox/campaigns/${c.id}`)}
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

// --- Main Export: Handles routing for campaign creation steps ---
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