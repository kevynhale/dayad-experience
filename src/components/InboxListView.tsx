import React, { useState } from "react";
import { Search, Filter, Users, MessageSquare, Inbox, ChevronDown } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

type InboxListItem = {
  id: string | number;
  name: string;
  avatar?: string;
  lastMessage: string;
  time: string;
  unread?: number;
  isMuted?: boolean;
  isMentioned?: boolean;
  isSelected?: boolean;
};

type InboxListViewProps = {
  title: string;
  items: InboxListItem[];
  searchPlaceholder?: string;
  filterLabel?: string;
  filterOptions?: string[];
  activeFilter?: string;
  onFilterChange?: (filter: string) => void;
  onItemClick?: (item: InboxListItem) => void;
  emptyText?: string;
};

export function InboxListView({
  title,
  items,
  searchPlaceholder = "Search",
  filterLabel = "Filter",
  filterOptions = [],
  activeFilter,
  onFilterChange,
  onItemClick,
  emptyText = "No conversations found.",
}: InboxListViewProps) {
  const [search, setSearch] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);

  // Filter and search logic
  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.lastMessage.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full w-full bg-white" style={{ minHeight: 0 }}>
      {/* Header */}
      <div className="flex items-center justify-between px-8 pt-8 pb-2">
        <h1 className="text-2xl font-bold">{title}</h1>
        {filterOptions.length > 0 && (
          <div className="relative">
            <button
              className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded bg-white text-base font-medium hover:bg-gray-50"
              type="button"
              onClick={() => setFilterOpen((v) => !v)}
            >
              <Filter className="w-5 h-5 text-gray-500" />
              <span>{activeFilter || filterOptions[0]}</span>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </button>
            {filterOpen && (
              <div className="absolute right-0 mt-2 bg-white border border-gray-200 rounded shadow-lg z-20 min-w-[160px]">
                {filterOptions.map((opt) => (
                  <button
                    key={opt}
                    className={`w-full text-left px-4 py-2 text-base hover:bg-gray-100 ${
                      (activeFilter || filterOptions[0]) === opt ? "font-semibold" : ""
                    }`}
                    onClick={() => {
                      setFilterOpen(false);
                      onFilterChange?.(opt);
                    }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
      {/* Search bar */}
      <div className="px-8 pb-2">
        <div className="relative w-full max-w-md">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <Search className="w-5 h-5" />
          </span>
          <input
            className="w-full pl-10 pr-3 py-2 rounded bg-gray-100 text-gray-700 placeholder-gray-500 focus:outline-none focus:bg-gray-100 border-0 shadow-none"
            placeholder={searchPlaceholder}
            value={search}
            onChange={e => setSearch(e.target.value)}
            type="text"
            aria-label="Search"
            style={{ fontSize: 16 }}
          />
        </div>
      </div>
      {/* List */}
      <div className="flex-1 min-h-0 overflow-y-auto px-0 pb-0">
        {filteredItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full py-16 text-gray-400">
            <Inbox className="w-12 h-12 mb-4" />
            <span className="text-lg">{emptyText}</span>
          </div>
        ) : (
          <ul className="flex flex-col gap-0">
            {filteredItems.map((item) => (
              <li
                key={item.id}
                className={`flex items-center px-8 py-5 border-b border-gray-100 cursor-pointer transition
                  ${item.isSelected ? "bg-blue-50" : "hover:bg-gray-50"}`}
                tabIndex={0}
                onClick={() => onItemClick?.(item)}
                style={{ minHeight: 72, userSelect: "none" }}
              >
                {/* Avatar */}
                <Avatar className="w-12 h-12 mr-4">
                  {item.avatar ? (
                    <AvatarImage src={item.avatar} alt={item.name} />
                  ) : (
                    <AvatarFallback>
                      {item.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase()}
                    </AvatarFallback>
                  )}
                </Avatar>
                {/* Main info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-base text-black truncate">{item.name}</span>
                    {item.isMentioned && (
                      <span className="ml-2 px-2 py-0.5 rounded bg-blue-100 text-blue-700 text-xs font-semibold">Mentioned</span>
                    )}
                    {item.isMuted && (
                      <span className="ml-2 px-2 py-0.5 rounded bg-gray-100 text-gray-500 text-xs font-semibold">Muted</span>
                    )}
                  </div>
                  <div className="text-sm text-gray-700 truncate">{item.lastMessage}</div>
                </div>
                {/* Time and unread */}
                <div className="flex flex-col items-end min-w-[80px] ml-4">
                  <span className="text-xs text-gray-500 font-medium">{item.time}</span>
                  {item.unread && item.unread > 0 && (
                    <span className="mt-2 inline-flex items-center justify-center rounded-full bg-blue-600 text-white text-xs font-bold px-2 py-0.5 min-w-[24px] h-6">
                      {item.unread}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}