import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, RefreshCw, Search } from "lucide-react";
import { campaigns as CAMPAIGNS } from "./Campaigns";

// For demo, a single recipient/response
const DEMO_RECIPIENTS = [
  {
    name: "Pier-Luc GoTo",
    number: "+14388169322",
    status: "Sent",
    events: "—",
    response: "Hello!",
  },
];

function formatDate(date: Date) {
  return date.toLocaleString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZoneName: "short",
  });
}

export default function CampaignDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const campaign = CAMPAIGNS.find(c => c.id === id);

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

  // For demo, use static recipient/response for "Sent" campaigns
  const recipients = campaign.status === "Sent" ? DEMO_RECIPIENTS : [];

  return (
    <div className="flex flex-col min-h-0 w-full bg-white">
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
          <span className="text-2xl font-bold text-black">1 <span className="text-base font-normal">delivered</span></span>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg px-6 py-4 flex flex-col">
          <span className="text-xs text-gray-500 font-medium mb-1">Responses</span>
          <span className="text-2xl font-bold text-black">1 <span className="text-base font-normal">· 100%</span></span>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg px-6 py-4 flex flex-col">
          <span className="text-xs text-gray-500 font-medium mb-1">Opt-outs</span>
          <span className="text-2xl font-bold text-black">0 <span className="text-base font-normal">· 0%</span></span>
        </div>
      </div>
      {/* Details row */}
      <div className="flex flex-col md:flex-row gap-4 px-8 mb-4">
        <div className="flex-1 bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-base text-gray-700">{recipients.length} recipients</span>
          </div>
          <div className="text-sm text-gray-700 mb-1">
            <span className="font-medium">To</span> <span className="ml-2">{recipients.length > 0 ? recipients[0].number : "-"}</span>
          </div>
          <div className="text-sm text-gray-700 mb-1">
            <span className="font-medium">From</span> <span className="ml-2">{campaign.from || "-"}</span>
          </div>
          <div className="text-sm text-gray-700 mb-1">
            <span className="font-medium">Sent on</span> <span className="ml-2">{formatDate(campaign.date)}</span>
          </div>
        </div>
        <div className="flex-1 bg-green-50 border border-green-100 rounded-lg p-4 min-w-[320px]">
          <div className="text-base text-gray-900 mb-2">{campaign.message}</div>
          <div className="text-sm text-gray-700">Reply STOP for opting out</div>
          <div className="text-right mt-2">
            <button className="text-green-700 underline text-sm font-medium" tabIndex={0}>View full message</button>
          </div>
        </div>
      </div>
      {/* Recipients and responses */}
      <div className="px-8">
        <div className="text-lg font-semibold mb-2">Recipients and responses</div>
        {/* Tabs */}
        <div className="flex items-center gap-2 mb-2">
          <button className="px-4 py-1.5 rounded-full bg-black text-white text-sm font-semibold">All ({recipients.length})</button>
          <button className="px-4 py-1.5 rounded-full bg-gray-100 text-gray-700 text-sm font-semibold">Sent (1)</button>
          <button className="px-4 py-1.5 rounded-full bg-gray-100 text-gray-700 text-sm font-semibold">Responded (1)</button>
          <button className="px-4 py-1.5 rounded-full bg-gray-100 text-gray-700 text-sm font-semibold">Opted out (0)</button>
          <button className="px-4 py-1.5 rounded-full bg-gray-100 text-gray-700 text-sm font-semibold">Failed (0)</button>
          <button className="px-4 py-1.5 rounded-full bg-gray-100 text-gray-700 text-sm font-semibold">Clicked (0)</button>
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
              {recipients.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-8 text-gray-400">
                    No recipients found.
                  </td>
                </tr>
              ) : (
                recipients.map((r, i) => (
                  <tr key={i} className="border-b border-gray-100">
                    <td className="py-3 px-4">{r.name}</td>
                    <td className="py-3 px-4">{r.number}</td>
                    <td className="py-3 px-4">
                      <span className="inline-block px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">Sent</span>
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
            1 - {recipients.length} of {recipients.length}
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

// Export campaigns for use in Campaigns.tsx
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
];