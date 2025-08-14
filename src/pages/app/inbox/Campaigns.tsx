import React, { useState } from "react";
import { Plus, FileText, Search, ChevronDown, Calendar, MessageSquare, MoreVertical, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate, Routes, Route, Navigate } from "react-router-dom";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";

// ... (rest of the file unchanged, see previous version for full code) ...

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