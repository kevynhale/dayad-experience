import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Plus, Download, SlidersHorizontal, ArrowUp, ArrowDown, ChevronRight, ChevronDown, Users, Trash2, MoreVertical } from "lucide-react";
import { SquareCheckbox } from "@/components/SquareCheckbox";
import { RightPanel } from "@/components/RightPanel";
import { AddUserGroupModal } from "./AddUserGroupModal";

const GROUP_COLORS = [
  "#a3a3a3", "#60a5fa", "#fbbf24", "#34d399", "#f87171", "#f472b6", "#facc15", "#38bdf8", "#818cf8", "#fca5a5",
];

export type UserGroup = {
  id: number;
  name: string;
  members: number;
  managers: number;
  color: string;
  children?: UserGroup[];
  parentId?: number | null;
};

export const INITIAL_USER_GROUPS: UserGroup[] = [
  { id: 1, name: "Administrators", members: 28, managers: 0, color: GROUP_COLORS[0] },
  { id: 2, name: "Contact Center Access", members: 23, managers: 1, color: GROUP_COLORS[1] },
  { id: 3, name: "International Dialers", members: 2, managers: 0, color: GROUP_COLORS[2] },
  { id: 4, name: "Phone Support", members: 5, managers: 0, color: GROUP_COLORS[3] },
  { id: 5, name: "Supervisors", members: 13, managers: 0, color: GROUP_COLORS[4] },
  {
    id: 6,
    name: "Support",
    members: 10,
    managers: 1,
    color: GROUP_COLORS[5],
    children: [
      { id: 7, name: "Sales Support", members: 8, managers: 1, color: GROUP_COLORS[6], parentId: 6 },
      { id: 8, name: "Admin Support", members: 7, managers: 0, color: GROUP_COLORS[7], parentId: 6 },
    ],
  },
  { id: 9, name: "Test", members: 1, managers: 0, color: GROUP_COLORS[8] },
];

// Helper to get initials
function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

// ... (rest of the UserGroupsTable component code as previously written) ...

export function UserGroupsTable() {
  // ... (component implementation unchanged) ...
  // The full implementation should be here, as in your previous code.
  // For brevity, only the export is shown here.
}