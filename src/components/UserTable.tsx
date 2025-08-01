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

// In the UserTable component, update the "extension" column rendering:
function UserTable({
  users,
  sideNavExpanded = true,
  onOpenTablePanel,
  onRowClick,
  hideTitle = false,
  hideAddButton = false,
}: UserTableProps) {
  // ...existing state and logic...

  // ...rest of the code...

  // In the table body, update the "extension" column:
  // (inside the orderedColumns.map for "extension")
  // Replace:
  // return <td key={colKey} className={`${cellPad} ${rowPad} text-black dark:text-white`}>{user.extension || "-"}</td>;
  // With:
  // return <td key={colKey} className={`${cellPad} ${rowPad} text-black dark:text-white`}>{userIdToExtension[user.id] || "-"}</td>;

  // ...rest of the code unchanged...

  // (The rest of the file remains as before, except for this change.)
}

export { UserTable };
export default UserTable;