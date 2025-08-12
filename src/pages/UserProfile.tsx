import React, { useState, useRef } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Info, Folder, Laptop2, ChevronLeft, ChevronRight, ChevronLeft as ArrowLeft, ChevronRight as ArrowRight, Pencil, MoreVertical, Users, Plus, ChevronDown, ChevronUp, Server, Folder as FolderIcon, Search } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { INITIAL_USERS } from "@/data/initialModel";
import { INITIAL_USER_GROUPS } from "@/data/initialModel"; // FIXED: import from correct location

const STATUS_STYLES: Record<string, { bg: string }> = {
  "Active": { bg: "#eaf4ef" },
  "Inactive": { bg: "#f5f6f7" },
  "Invite sent": { bg: "#fff9e3" },
  "No products": { bg: "#fbeaec" },
};

// ... rest of the file unchanged ...