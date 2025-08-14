import React, { useState } from "react";
import { Search, Filter, Users, MessageSquare, Archive, CheckCircle2 } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

// Mock data for demonstration
type InboxItem = {
  id: number;
  name: string;
  avatar?: string;
  initials?: string;
  lastMessage: string;
  unread: number;
  timestamp: string;
  muted?: boolean;
  archived?: boolean;
  isBot?: boolean;
};

const MOCK_INBOXES: InboxItem[] = [
  {
    id: 1,
    name: "Support",
    avatar: "",
    initials: "SU",
    lastMessage: "Hi, I need help with my order.",
    unread: 2,
    timestamp: "2m",
  },
  {
    id: 2,
    name: "Sales",
    avatar: "",
    initials: "SA",
    lastMessage: "Can you send the latest pricing?",
    unread: 0,
    timestamp: "8m",
  },
  {
    id: 3,
    name: "VIP Clients",
    avatar: "",
    initials: "VC",
    lastMessage: "Thank you for the quick response.",
    unread: 1,
    timestamp: "1h",
    muted: true,
  },
  {
    id: 4,
    name: "Bot Assistant",
    avatar: "",
    initials: "BA",
    lastMessage: "Welcome! How can I help you today?",
    unread: 0,
    timestamp: "3h",
    isBot: true,
  },
  {
    id: 5,
    name: "Billing",
    avatar: "",
    initials: "BI",
    lastMessage: "Your invoice is ready.",
    unread: 0,
    timestamp: "1d",
    archived: true,
  },
];

type InboxListViewProps = {
  title: string;
  subtitle?: string;
  items?: InboxItem[];
  emptyText?: string;
  showFilter?: boolean;
  filterLabel?: string;
  filterOptions?: string[];
  defaultFilter?: string;
};

export function InboxListView({
  title,
  subtitle,
  items = MOCK_INBOXES,
  emptyText = "No conversations found.",
  showFilter = true,
  filterLabel = "All",
  filterOptions = ["All", "Unread", "Archived"],
  defaultFilter = "All",
}: InboxListViewProps) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState(defaultFilter);

  // Filter and search logic
  const filteredItems = items.filter((item) => {
    if (filter === "Unread" && item.unread === 0) return false;
    if (filter === "Archived" && !item.archived) return false;
    if (filter === "All" || filter === "") return true;
    return true;
  }).filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.lastMessage.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full w-full bg-white" style={{ minHeight: 0 }}>
      {/* Header */}
      <div className="flex items-center justify-between px-8 pt-8 pb-2">
        <div>
          <h1 className="text-3xl font-bold text-black">{title}</h1>
          {subtitle && <div className="text-base text-gray-500 mt-1">{subtitle}</div>}
        </div>
        <button
          className="flex items-center gap-2 px-4 py-2 text-base font-semibold border border-gray-300 rounded bg-white text-black hover:bg-gray-100"
          type="button"
        >
          <Users className="w-5 h-5" />
          New conversation
        </button>
      </div>
      {/* Search and filter bar */}
      <div className="flex items-center gap-4 px-8 pb-2">
        <div className="relative w-72">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <Search className="w-5 h-5" />
          </span>
          <input
            className="w-full pl-10 pr-3 py-2 rounded bg-gray-100 text-gray-700 placeholder-gray-500 focus:outline-none focus:bg-gray-100 border-0 shadow-none"
            placeholder="Search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            type="text"
            aria-label="Search"
            style={{ fontSize: 16 }}
          />
        </div>
        {showFilter && (
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-sm text-gray-700 font-medium">{filterLabel}</span>
            <select
              className="border border-gray-300 rounded px-2 py-1 text-sm bg-white text-gray-900"
              value={filter}
              onChange={e => setFilter(e.target.value)}
            >
              {filterOptions.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
            <button
              className="ml-2 p-2 rounded hover:bg-gray-100 border border-gray-200"
              aria-label="Filter"
              type="button"
            >
              <Filter className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        )}
      </div>
      {/* Divider */}
      <div className="border-b border-gray-200 mb-0" />
      {/* List */}
      <div className="flex-1 min-h-0 overflow-y-auto px-0 py-0">
        {filteredItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full py-16 text-gray-400">
            <MessageSquare className="w-10 h-10 mb-2" />
            <span className="text-base">{emptyText}</span>
          </div>
        ) : (
          <ul className="divide-y divide-gray-100">
            {filteredItems.map((item) => (
              <li
                key={item.id}
                className="flex items-center gap-4 px-8 py-5 hover:bg-gray-50 transition cursor-pointer"
                tabIndex={0}
                style={{ userSelect: "none" }}
              >
                {/* Avatar */}
                <Avatar className="w-12 h-12">
                  {item.avatar ? (
                    <AvatarImage src={item.avatar} alt={item.name} />
                  ) : (
                    <AvatarFallback>
                      {item.initials || item.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  )}
                </Avatar>
                {/* Main info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-base text-black truncate">{item.name}</span>
                    {item.isBot && (
                      <span className="ml-2 px-2 py-0.5 rounded bg-yellow-100 text-yellow-800 text-xs font-semibold">Bot</span>
                    )}
                    {item.archived && (
                      <span className="ml-2 px-2 py-0.5 rounded bg-gray-100 text-gray-700 text-xs font-semibold flex items-center gap-1">
                        <Archive className="w-3 h-3 inline" /> Archived
                      </span>
                    )}
                    {item.muted && (
                      <span className="ml-2 px-2 py-0.5 rounded bg-gray-100 text-gray-700 text-xs font-semibold">Muted</span>
                    )}
                  </div>
                  <div className="text-sm text-gray-700 truncate max-w-[340px]">{item.lastMessage}</div>
                </div>
                {/* Unread badge */}
                {item.unread > 0 && (
                  <span className="ml-4 flex items-center justify-center rounded-full bg-blue-600 text-white font-bold text-xs" style={{ minWidth: 28, height: 28 }}>
                    {item.unread}
                  </span>
                )}
                {/* Timestamp */}
                <span className="ml-4 text-xs text-gray-500 font-medium min-w-[40px] text-right">{item.timestamp}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}