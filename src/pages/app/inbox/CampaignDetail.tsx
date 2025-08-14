import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, RefreshCw, Search, X } from "lucide-react";
import { useCampaigns } from "./campaignsContext";

// ... rest of the file remains unchanged, but replace the import of campaigns with useCampaigns ...

export default function CampaignDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { campaigns } = useCampaigns();
  const campaign = campaigns.find(c => c.id === id);

  // ... rest of the file unchanged ...
  // (all logic for recipients, filters, etc. remains the same)
}