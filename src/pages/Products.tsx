import { useState } from "react";
import { InfoBanner } from "@/components/InfoBanner";
import { Phone, Video, ChevronDown } from "lucide-react";
import {
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import { useNavigate } from "react-router-dom";
import { INITIAL_USERS } from "@/data/initialModel"; // Fixed import

// ... rest of file unchanged ...