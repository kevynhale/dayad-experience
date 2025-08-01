import React from "react";
import { UserTable } from "@/components/UserTable";

// The roles that are available in the roles table
export const USER_ROLES = [
  "Super admin",
  "Admin",
  "Member",
  "[Migrated] - Contact Center Access",
  "[Migrated] Pay invoices, View invoices, Configure billing",
  "[Migrated] - Supervisors",
  "[Migrated] View reports",
  "Customer Service",
  "Testing manager role",
];

export const USERS = [
  {
    id: 1,
    name: "Aaron Jones",
    email: "aaron.jones@logmein.com",
    status: "Inactive",
    role: "[Migrated] - Contact Center Access",
    userGroups: [],
    capabilities: [],
    extension: "0397",
    avatar: "",
  },
  {
    id: 2,
    name: "Adam Batchelder",
    email: "adam.batchelder@goto.com",
    status: "Active",
    role: "Super admin",
    userGroups: [],
    capabilities: [],
    extension: "",
    avatar: "",
  },
  {
    id: 3,
    name: "Adam Sisouphanh",
    email: "adam.sisouphanh@goto.com",
    status: "Inactive",
    role: "[Migrated] - Contact Center Access",
    userGroups: [],
    capabilities: [],
    extension: "",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 4,
    name: "Admin User",
    email: "g2c-boss-child-2@jedix.com",
    status: "Inactive",
    role: "Super admin",
    userGroups: [],
    capabilities: [],
    extension: "0404",
    avatar: "",
  },
  {
    id: 5,
    name: "Agent 10",
    email: "agentten@mailinator.com",
    status: "Invite sent",
    role: "Member",
    userGroups: [],
    capabilities: ["phone", "video", "monitor"],
    extension: "3010",
    avatar: "",
  },
  {
    id: 6,
    name: "Agent 9",
    email: "agentnine@mailinator.com",
    status: "Invite sent",
    role: "Member",
    userGroups: ["Support"],
    capabilities: ["phone", "video", "monitor"],
    extension: "3009",
    avatar: "",
  },
  {
    id: 7,
    name: "Agent Five",
    email: "agentfive@mailinator.com",
    status: "No products",
    role: "Member",
    userGroups: [],
    capabilities: [],
    extension: "",
    avatar: "",
  },
  {
    id: 8,
    name: "Agent Four",
    email: "agentfour@mailinator.net",
    status: "No products",
    role: "Member",
    userGroups: ["Admin Support"],
    capabilities: [],
    extension: "",
    avatar: "",
  },
  {
    id: 9,
    name: "Agent Two",
    email: "agenttwo@mailinator.net",
    status: "Invite sent",
    role: "Member",
    userGroups: ["Support"],
    capabilities: ["phone"],
    extension: "3002",
    avatar: "",
  },
  {
    id: 10,
    name: "Agent Three",
    email: "agentthree@mailinator.com",
    status: "No products",
    role: "Member",
    userGroups: ["Sales Support"],
    capabilities: [],
    extension: "",
    avatar: "",
  },
  {
    id: 11,
    name: "Agent 7",
    email: "agentseven@mailinator.com",
    status: "Invite sent",
    role: "Member",
    userGroups: [],
    capabilities: ["phone"],
    extension: "3007",
    avatar: "",
  },
  {
    id: 12,
    name: "Agent 11",
    email: "agenteleven@mailinator.com",
    status: "Invite sent",
    role: "[Migrated] - Supervisors",
    userGroups: ["Administrators"],
    capabilities: ["phone", "video", "monitor"],
    extension: "0234",
    avatar: "",
  },
];

export default function Users({
  sideNavExpanded,
  onOpenTablePanel,
}: {
  sideNavExpanded: boolean;
  onOpenTablePanel: (props: any) => void;
}) {
  return (
    <UserTable
      users={USERS}
      sideNavExpanded={sideNavExpanded}
      onOpenTablePanel={onOpenTablePanel}
    />
  );
}