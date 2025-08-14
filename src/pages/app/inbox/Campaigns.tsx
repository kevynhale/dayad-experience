import React, { useState } from "react";
import { Plus, FileText, Search, ChevronDown, Calendar, MessageSquare, MoreVertical, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate, Routes, Route } from "react-router-dom";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { CampaignCreateLayout } from "@/components/CampaignCreateLayout";

// Export campaigns array for use in detail page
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

// --- Shared blank content for all steps for now ---
function BlankStep({ step }: { step: number }) {
  const [title, setTitle] = useState("New Campaign 8/14/2025");
  return (
    <CampaignCreateLayout
      step={step}
      title={title}
      onTitleChange={setTitle}
      onCancel={() => {}}
      onSaveDraft={() => {}}
      onBack={() => {}}
      onNext={() => {}}
      disableBack={step === 0}
      disableNext={false}
    >
      {/* Content area left blank for now */}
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

  // Filter campaigns
  let filtered = campaigns;
  if (status !== "Any") {
    filtered = filtered.filter(c => c.status === status);
  }
  if (search.trim()) {
    filtered = filtered.filter(c =>
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.message.toLowerCase().includes(search.toLowerCase())
    );
  }
  // Group by month
  const grouped = groupCampaignsByMonth(filtered);

  return (
    <div className="flex flex-col min-h-0 w-full bg-white">
      <div className="flex items-center justify-between px-8 pt-8 pb-2">
        <h1 className="text-3xl font-bold text-black">Campaigns</h1>
        <Button
          className="bg-black text-white hover:bg-gray-900 px-4 py-2 text-base font-semibold flex items-center gap-2"
          onClick={() => navigate("create/message")}
        >
          <Plus className="w-5 h-5 mr-1" />
          New campaign
        </Button>
      </div>
      <div className="flex items-center gap-4 px-8 pb-4">
        <div className="relative w-64">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <Search className="w-5 h-5" />
          </span>
          <input
            className="w-full pl-10 pr-3 py-2 rounded bg-gray-100 text-gray-700 placeholder-gray-500 focus:outline-none focus:bg-gray-100 border-0 shadow-none"
            placeholder="Search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            type="text"
            aria-label="Search"
            style={{ fontSize: 16 }}
          />
        </div>
        <Popover open={statusOpen} onOpenChange={setStatusOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="border-gray-200 text-black bg-white hover:bg-gray-50 px-3 py-2 text-base font-medium flex items-center gap-2"
              type="button"
            >
              Status: {status}
              <ChevronDown className="w-4 h-4 ml-1" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-48 p-0">
            <div className="flex flex-col">
              {statusOptions.map(opt => (
                <button
                  key={opt}
                  className={`w-full text-left px-4 py-2 hover:bg-gray-100 ${status === opt ? "font-semibold" : ""}`}
                  onClick={() => {
                    setStatus(opt);
                    setStatusOpen(false);
                  }}
                >
                  {opt}
                </button>
              ))}
            </div>
          </PopoverContent>
        </Popover>
        <select
          className="border border-gray-300 rounded px-2 py-2 text-base bg-white text-gray-900"
          value={from}
          onChange={e => setFrom(e.target.value)}
        >
          {fromOptions.map(opt => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>
      <div className="flex-1 min-h-0 flex flex-col px-8 pb-0">
        {grouped.length === 0 ? (
          <div className="text-gray-400 text-center py-16">No campaigns found.</div>
        ) : (
          grouped.map(([month, group]) => (
            <div key={month} className="mb-8">
              <div className="text-lg font-semibold mb-2">{month}</div>
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left font-bold py-4 px-6 bg-white text-black text-base">Title</th>
                      <th className="text-left font-bold py-4 px-6 bg-white text-black text-base">Message</th>
                      <th className="text-left font-bold py-4 px-6 bg-white text-black text-base">Status</th>
                      <th className="text-left font-bold py-4 px-6 bg-white text-black text-base">Date</th>
                      <th className="text-left font-bold py-4 px-6 bg-white text-black text-base">From</th>
                      <th className="text-right font-bold py-4 px-6 bg-white text-black text-base"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.map(c => (
                      <tr
                        key={c.id}
                        className="border-b last:border-b-0 border-gray-100 hover:bg-blue-50 transition cursor-pointer"
                        onClick={() => navigate(`/app/inbox/campaigns/${c.id}`)}
                        tabIndex={0}
                        style={{ userSelect: "none" }}
                      >
                        <td className="py-4 px-6 align-top min-w-[180px] font-medium text-black">{c.title}</td>
                        <td className="py-4 px-6 align-top min-w-[180px] text-black">{c.message}</td>
                        <td className="py-4 px-6 align-top min-w-[120px]">
                          <Badge
                            variant={c.status === "Draft" ? "secondary" : "default"}
                            className={`px-2 py-0.5 text-xs font-semibold rounded-full ${
                              c.status === "Draft"
                                ? "bg-gray-200 text-gray-700 border border-gray-300"
                                : "bg-green-100 text-green-700 border border-green-200"
                            }`}
                          >
                            {c.status}
                          </Badge>
                        </td>
                        <td className="py-4 px-6 align-top min-w-[120px] text-black">
                          {c.date.toLocaleDateString()}
                        </td>
                        <td className="py-4 px-6 align-top min-w-[120px] text-black">{c.from}</td>
                        <td className="py-4 px-6 align-top min-w-[40px] text-right">
                          <MoreVertical className="w-5 h-5 text-gray-400" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))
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
      <Route path="create/message" element={<BlankStep step={0} />} />
      <Route path="create/recipients" element={<BlankStep step={1} />} />
      <Route path="create/schedule" element={<BlankStep step={2} />} />
      <Route path="create/review" element={<BlankStep step={3} />} />
    </Routes>
  );
}