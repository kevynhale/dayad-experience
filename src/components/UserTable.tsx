import React, { useState, useRef, useLayoutEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Download,
  Filter,
  Plus,
  Info,
  RefreshCw,
  Phone,
  Video,
  Monitor,
  Users as UsersIcon,
  Trash2,
  MoreVertical,
  SlidersHorizontal,
  ArrowUp,
  ArrowDown,
  Minus,
} from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { SquareCheckbox } from "@/components/SquareCheckbox";
import { userIdToExtension } from "@/data/extensionUserLinkModel";

// ...rest of the file unchanged...

// In the table rendering, update the "extension" column:
                          if (colKey === "extension") {
                            // Only show if user is primary for a direct extension
                            const ext = userIdToExtension[user.id];
                            return <td key={colKey} className={`${cellPad} ${rowPad} text-black dark:text-white`}>{ext || "-"}</td>;
                          }
// ...rest of the file unchanged...

export { UserTable };
export default UserTable;