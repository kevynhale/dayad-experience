import { GoToLogo } from "@/components/GoToLogo";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import {
  ChevronDown,
  Rocket,
  ShoppingCart,
  Bell,
  HelpCircle,
  UserCircle2,
  PlusSquare,
  LogOut,
  ExternalLink,
  ChevronRight,
  Moon,
  User as UserIcon,
  Check,
  Sun,
  Laptop2,
  Search,
  Circle,
  Download as DownloadIcon,
  Calendar, // <-- FIXED: Import Calendar icon
  MapPin,
} from "lucide-react";
import React, { useState, useEffect, useRef } from "react";
import { useAccount } from "@/context/AccountContext";
import { useUser } from "@/context/UserContext";
import { Link, useNavigate } from "react-router-dom";
import { GlobalSearchResults } from "./GlobalSearchResults";
import { ActiveCallChip } from "./ActiveCallChip";
import { useSessionRecording } from "@/context/SessionRecordingContext";
import { GoToGLogoIcon } from "./icons/GoToGLogoIcon";
import { GridIcon } from "./icons/GridIcon";

// ...rest of the file remains unchanged...