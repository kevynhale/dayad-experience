import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, RefreshCw, Search, X } from "lucide-react";

// For demo, a single recipient/response
const DEMO_RECIPIENTS = [
  {
    name: "Pier-Luc GoTo",
    number: "+14388169322",
    status: "Sent",
    events: "—",
    response: "Hello!",
    responded: true,
    optedOut: false,
    failed: false,
    clicked: false,
  },
  {
    name: "No Response User",
    number: "+14381112222",
    status: "Sent",
    events: "—",
    response: "",
    responded: false,
    optedOut: false,
    failed: false,
    clicked: false,
  },
  {
    name: "Opted Out User",
    number: "+14383334444",
    status: "Opted out",
    events: "—",
    response: "",
    responded: false,
    optedOut: true,
    failed: false,
    clicked: false,
  },
  {
    name: "Failed User",
    number: "+14385556666",
    status: "Failed",
    events: "—",
    response: "",
    responded: false,
    optedOut: false,
    failed: true,
    clicked: false,
  },
  {
    name: "Clicked User",
    number: "+14387778888",
    status: "Sent",
    events: "—",
    response: "",
    responded: false,
    optedOut: false,
    failed: false,
    clicked: true,
  },
];

const FILTERS = [
  { key: "all", label: "All", fn: () => true },
  { key: "sent", label: "Sent", fn: (r: any) => r.status === "Sent" },
  { key: "responded", label: "Responded", fn: (r: any) => !!r.responded },
  { key: "optedOut", label: "Opted out", fn: (r: any) => !!r.optedOut },
  { key: "failed", label: "Failed", fn: (r: any) => !!r.failed },
  { key: "clicked", label: "Clicked", fn: (r: any) => !!r.clicked },
];

const GOTO_GREEN = "#1b8756";
const GOTO_GREEN_HOVER = "#176e47";
const GRAY_BG = "#f1f5f9";
const GRAY_HOVER = "#e2e8f0";
const MSG_BG = "#eaf6f2";

// For demo: use a local campaigns array
const campaigns = [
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
];

function formatDate(date: Date) {
  // Example: Tuesday, Jan 21, 1:50 PM MST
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

// Phone mockup for modal
function PhoneMockup({ messageLines }: { messageLines: string[] }) {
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
          <div
            style={{
              background: MSG_BG,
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
        </div>
      </div>
    </div>
  );
}

// Recipients box with horizontal lines and right-aligned values
function RecipientsBox({
  recipientsCount,
  groupName,
  toValue,
  fromValue,
  sentOnValue,
}: {
  recipientsCount: number;
  groupName?: string;
  toValue: string;
  fromValue: string;
  sentOnValue: string;
}) {
  return (
    <div
      className="bg-white border border-gray-200 rounded-md"
      style={{
        minWidth: 0,
        minHeight: 0,
        fontSize: 15,
        boxShadow: "none",
        padding: 0,
        margin: 0,
      }}
    >
      <div className="flex items-start justify-between px-4 pt-4 pb-2">
        <div />
        <div className="flex flex-col items-end">
          <span className="text-base font-bold text-black">{recipientsCount} recipient{recipientsCount !== 1 ? "s" : ""}</span>
          <span className="text-xs text-gray-500">{groupName || "Kevyn Group"}</span>
        </div>
      </div>
      <div className="border-t border-gray-100" />
      <div className="flex items-center px-4 py-3" style={{ minHeight: 36 }}>
        <span className="text-sm text-gray-500 flex-1">To</span>
        <span className="text-base text-black text-right flex-1">{toValue}</span>
      </div>
      <div className="border-t border-gray-100" />
      <div className="flex items-center px-4 py-3" style={{ minHeight: 36 }}>
        <span className="text-sm text-gray-500 flex-1">From</span>
        <span className="text-base text-black text-right flex-1">{fromValue}</span>
      </div>
      <div className="border-t border-gray-100" />
      <div className="flex items-center px-4 py-3" style={{ minHeight: 36 }}>
        <span className="text-sm text-gray-500 flex-1">Sent on</span>
        <span className="text-base text-black text-right flex-1">{sentOnValue}</span>
      </div>
    </div>
  );
}

export default function CampaignDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const campaign = campaigns.find(c => c.id === id);

  // For demo, use static recipients for "Sent" campaigns
  const allRecipients = campaign && campaign.status === "Sent" ? DEMO_RECIPIENTS : [];

  // Filter state
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [showMsgModal, setShowMsgModal] = useState(false);

  // Filtered recipients
  const filterObj = FILTERS.find(f => f.key === selectedFilter) || FILTERS[0];
  const filteredRecipients = allRecipients.filter(filterObj.fn);

  // Count for each filter
  const filterCounts: Record<string, number> = {};
  FILTERS.forEach(f => {
    filterCounts[f.key] = allRecipients.filter(f.fn).length;
  });

  // Message lines for demo
  const messageLines = [
    `GoTo: ${campaign?.message || ""}`,
    "Reply STOP for opting out",
  ];

  if (!campaign) {
    return (
      <div className="p-8">
        <div className="text-lg text-gray-500">Campaign not found.</div>
        <button
          className="mt-4 text-blue-700 underline"
          onClick={() => navigate("/app/inbox/campaigns")}
        >
          Back to campaigns
        </button>
      </div>
    );
  }

  // Recipients box values
  const recipientsCount = allRecipients.length;
  const groupName = undefined; // Replace with real group if available
  const toValue = recipientsCount > 0 ? allRecipients[0].number : "-";
  const fromValue = campaign.from || "-";
  const sentOnValue = formatDate(campaign.date);

  return (
    <div className="flex flex-col min-h-0 w-full bg-white">
      {/* Modal for full message */}
      {showMsgModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ background: "rgba(30,30,30,0.18)" }}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl border border-gray-200 relative flex flex-col"
            style={{
              minWidth: 380,
              maxWidth: 520,
              width: "100%",
              minHeight: 420,
              padding: 0,
            }}
            role="dialog"
            aria-modal="true"
          >
            {/* Modal header */}
            <div className="flex items-center justify-between px-6 pt-6 pb-2">
              <span className="text-xl font-bold">Campaign from recipients</span>
              <button
                className="p-1 rounded hover:bg-gray-100"
                aria-label="Close"
                onClick={() => setShowMsgModal(false)}
                type="button"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            {/* Phone mockup */}
            <PhoneMockup messageLines={messageLines} />
            {/* Modal footer */}
            <div className="flex justify-end px-6 pb-6">
              <button
                className="bg-black text-white rounded px-4 py-2 text-base font-medium hover:bg-gray-900"
                onClick={() => setShowMsgModal(false)}
                type="button"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Breadcrumb */}
      <div className="flex items-center text-sm text-gray-500 px-8 pt-8 pb-2 gap-2">
        <Link to="/app/inbox/campaigns" className="hover:underline text-green-700">Campaigns</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-black">{campaign.title}</span>
      </div>
      {/* Title and status */}
      <div className="flex items-center gap-3 px-8 pt-2 pb-4">
        <h1 className="text-3xl font-bold text-black">{campaign.title}</h1>
        <Badge
          variant={campaign.status === "Draft" ? "secondary" : "default"}
          className={`ml-2 px-2 py-0.5 text-xs font-semibold rounded-full ${
            campaign.status === "Draft"
              ? "bg-gray-200 text-gray-700 border border-gray-300"
              : "bg-green-100 text-green-700 border border-green-200"
          }`}
        >
          {campaign.status}
        </Badge>
      </div>
      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 px-8 mb-4">
        <div className="bg-white border border-gray-200 rounded-lg px-6 py-4 flex flex-col">
          <span className="text-xs text-gray-500 font-medium mb-1">Messages</span>
          <span className="text-2xl font-bold text-black">{allRecipients.length} <span className="text-base font-normal">delivered</span></span>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg px-6 py-4 flex flex-col">
          <span className="text-xs text-gray-500 font-medium mb-1">Responses</span>
          <span className="text-2xl font-bold text-black">{filterCounts["responded"]} <span className="text-base font-normal">· {allRecipients.length ? Math.round((filterCounts["responded"]/allRecipients.length)*100) : 0}%</span></span>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg px-6 py-4 flex flex-col">
          <span className="text-xs text-gray-500 font-medium mb-1">Opt-outs</span>
          <span className="text-2xl font-bold text-black">{filterCounts["optedOut"]} <span className="text-base font-normal">· {allRecipients.length ? Math.round((filterCounts["optedOut"]/allRecipients.length)*100) : 0}%</span></span>
        </div>
      </div>
      {/* Details row */}
      <div className="flex flex-col md:flex-row gap-4 px-8 mb-4">
        <div className="flex-1 min-w-[260px] max-w-[340px] flex flex-col justify-between">
          <RecipientsBox
            recipientsCount={recipientsCount}
            groupName={groupName}
            toValue={toValue}
            fromValue={fromValue}
            sentOnValue={sentOnValue}
          />
        </div>
        {/* Message box */}
        <div className="flex-1 min-w-[320px] flex flex-col justify-between">
          <div
            className="px-6 py-5 mb-2"
            style={{
              background: MSG_BG,
              fontSize: 16,
              color: "#111",
              minHeight: 70,
              fontWeight: 400,
              lineHeight: 1.6,
              wordBreak: "break-word",
              boxShadow: "0 1px 4px 0 rgba(60,60,60,0.04)",
              borderTopLeftRadius: 0,
              borderTopRightRadius: 16,
              borderBottomRightRadius: 16,
              borderBottomLeftRadius: 16,
            }}
          >
            {messageLines.map((line, i) => (
              <div key={i} style={{ marginBottom: i < messageLines.length - 1 ? 12 : 0 }}>{line}</div>
            ))}
          </div>
          <div className="flex justify-end mt-0">
            <button
              className="text-green-700 hover:underline text-sm font-medium"
              tabIndex={0}
              style={{ background: "none", border: "none", outline: "none", cursor: "pointer" }}
              onClick={() => setShowMsgModal(true)}
            >
              View full message
            </button>
          </div>
        </div>
      </div>
      {/* Recipients and responses */}
      <div className="px-8">
        <div className="text-lg font-semibold mb-2">Recipients and responses</div>
        {/* Filter chips */}
        <div className="flex items-center gap-2 mb-2">
          {FILTERS.map(f => {
            const selected = selectedFilter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                className={`
                  px-4 py-1.5 rounded-full text-sm font-semibold transition-colors
                  ${selected
                    ? ""
                    : ""
                  }
                `}
                style={{
                  background: selected ? GOTO_GREEN : GRAY_BG,
                  color: selected ? "#fff" : "#111",
                  fontWeight: 600,
                  border: "none",
                  outline: "none",
                  minWidth: 0,
                  boxShadow: "none",
                  cursor: "pointer",
                  transition: "background 0.15s, color 0.15s",
                }}
                onClick={() => setSelectedFilter(f.key)}
                onMouseOver={e => {
                  if (!selected) e.currentTarget.style.background = GRAY_HOVER;
                  else e.currentTarget.style.background = GOTO_GREEN_HOVER;
                }}
                onMouseOut={e => {
                  if (!selected) e.currentTarget.style.background = GRAY_BG;
                  else e.currentTarget.style.background = GOTO_GREEN;
                }}
              >
                {f.label} <span className="font-normal">({filterCounts[f.key]})</span>
              </button>
            );
          })}
        </div>
        {/* Search */}
        <div className="flex items-center gap-2 mb-2">
          <div className="relative w-64">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <Search className="w-5 h-5" />
            </span>
            <input
              className="w-full pl-10 pr-3 py-2 rounded bg-gray-100 text-gray-700 placeholder-gray-500 focus:outline-none focus:bg-gray-100 border-0 shadow-none"
              placeholder="Search"
              type="text"
              aria-label="Search"
              style={{ fontSize: 16 }}
              disabled
            />
          </div>
        </div>
        {/* Table */}
        <div className="overflow-x-auto border rounded">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left font-medium py-3 px-4">Name</th>
                <th className="text-left font-medium py-3 px-4">Number</th>
                <th className="text-left font-medium py-3 px-4">Status</th>
                <th className="text-left font-medium py-3 px-4">Events</th>
                <th className="text-left font-medium py-3 px-4">Response</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecipients.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-8 text-gray-400">
                    No recipients found.
                  </td>
                </tr>
              ) : (
                filteredRecipients.map((r, i) => (
                  <tr key={i} className="border-b border-gray-100">
                    <td className="py-3 px-4">{r.name}</td>
                    <td className="py-3 px-4">{r.number}</td>
                    <td className="py-3 px-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                        r.status === "Sent"
                          ? "bg-green-100 text-green-700"
                          : r.status === "Opted out"
                          ? "bg-yellow-100 text-yellow-700"
                          : r.status === "Failed"
                          ? "bg-red-100 text-red-700"
                          : "bg-gray-100 text-gray-700"
                      }`}>
                        {r.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">{r.events}</td>
                    <td className="py-3 px-4">{r.response}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div className="flex items-center justify-between mt-2 text-sm text-gray-600">
          <div>
            Rows per page
            <select className="ml-2 border border-gray-300 rounded px-2 py-1 text-sm bg-white text-gray-900" defaultValue={25} disabled>
              <option value={25}>25</option>
            </select>
          </div>
          <div>
            {filteredRecipients.length === 0
              ? "0"
              : `1 - ${filteredRecipients.length} of ${filteredRecipients.length}`}
          </div>
          <div>
            <button className="rounded-full text-black px-2 py-1 hover:bg-gray-100 disabled:opacity-50" disabled>
              &lt;
            </button>
            <span className="mx-2">Page 1 of 1</span>
            <button className="rounded-full text-black px-2 py-1 hover:bg-gray-100 disabled:opacity-50" disabled>
              &gt;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}