import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft } from "lucide-react";

// This should match the campaigns array in Campaigns.tsx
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

export default function CampaignOverviewPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const campaign = campaigns.find(c => c.id === id);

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

  return (
    <div className="flex flex-col min-h-0 w-full bg-white">
      {/* Breadcrumb */}
      <div className="flex items-center text-sm text-gray-500 px-8 pt-8 pb-2 gap-2">
        <Link to="/app/inbox/campaigns" className="hover:underline text-green-700">Campaigns</Link>
        <ChevronLeft className="w-4 h-4" />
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
              : campaign.status === "Sent"
              ? "bg-green-100 text-green-700 border border-green-200"
              : campaign.status === "Paused"
              ? "bg-yellow-100 text-yellow-700 border border-yellow-200"
              : campaign.status === "Scheduled"
              ? "bg-blue-100 text-blue-700 border border-blue-200"
              : campaign.status === "Sending"
              ? "bg-purple-100 text-purple-700 border border-purple-200"
              : campaign.status === "Canceled"
              ? "bg-red-100 text-red-700 border border-red-200"
              : "bg-gray-100 text-gray-700 border border-gray-200"
          }`}
        >
          {campaign.status}
        </Badge>
      </div>
      {/* Details */}
      <div className="px-8 pb-8">
        <div className="bg-white border border-gray-200 rounded-lg px-6 py-4 flex flex-col max-w-xl">
          <div className="mb-2">
            <span className="text-xs text-gray-500 font-medium">Message</span>
            <div className="text-base text-black">{campaign.message}</div>
          </div>
          <div className="mb-2">
            <span className="text-xs text-gray-500 font-medium">From</span>
            <div className="text-base text-black">{campaign.from}</div>
          </div>
          <div className="mb-2">
            <span className="text-xs text-gray-500 font-medium">Date</span>
            <div className="text-base text-black">{formatDate(campaign.date)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}