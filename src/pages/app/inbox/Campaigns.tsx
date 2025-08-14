import React, { useState } from "react";
import { Plus, FileText, Search, ChevronDown, Calendar, MessageSquare, MoreVertical, Check, Inbox } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate, Routes, Route, Navigate, useParams, useLocation } from "react-router-dom";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { CampaignCreateHeader } from "@/components/CampaignCreateHeader";

// ... (rest of the file unchanged above)

  // Handler for clicking a campaign in the list
  function handleCampaignClick(c: Campaign) {
    if (c.status && String(c.status).toLowerCase() === "draft") {
      // Only draft campaigns go to the create flow
      const step = c.currentStep || "message";
      navigate(`/app/inbox/campaigns/${c.id}/${step}`);
    } else {
      // All others go to the overview/review page
      navigate(`/app/inbox/campaigns/${c.id}/review`);
    }
  }

// ... (rest of the file unchanged below)