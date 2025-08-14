import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, RefreshCw, Search, X } from "lucide-react";
import { campaigns as CAMPAIGNS } from "./campaignsData";

// Example: show campaign details by id
function CampaignDetail() {
  const { id } = useParams<{ id: string }>();
  const campaign = CAMPAIGNS.find(c => c.id === id);

  if (!campaign) {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-2">Campaign not found</h1>
        <Link to="/app/inbox/campaigns" className="text-blue-600 underline">Back to Campaigns</Link>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <div className="mb-4">
        <Link to="/app/inbox/campaigns" className="text-blue-600 underline">Campaigns</Link>
        <ChevronRight className="inline w-4 h-4 mx-1" />
        <span className="text-gray-700">{campaign.title}</span>
      </div>
      <h1 className="text-3xl font-bold mb-2">{campaign.title}</h1>
      <div className="mb-2 text-gray-600">Status: <Badge>{campaign.status}</Badge></div>
      <div className="mb-2 text-gray-600">From: <span className="font-mono">{campaign.from}</span></div>
      <div className="mb-2 text-gray-600">Date: {campaign.date.toLocaleString()}</div>
      <div className="mb-4">
        <div className="font-semibold mb-1">Message:</div>
        <div className="bg-gray-50 border border-gray-200 rounded p-4">{campaign.message}</div>
      </div>
      <Button variant="outline" onClick={() => window.history.back()}>Back</Button>
    </div>
  );
}

export default CampaignDetail;