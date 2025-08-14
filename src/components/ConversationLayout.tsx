import React from "react";
import { MessageSquare, Filter, ChevronDown, ChevronUp, ChevronRight, Users, Inbox, Search } from "lucide-react";

// Types for conversation list and messages
export type ConversationListItem = {
  id: string;
  name: string;
  avatar?: string;
  lastMessage?: string;
  lastTime?: string;
  unread?: boolean;
  group?: string; // e.g. "Today", "This month"
  meta?: string;
  isSelected?: boolean;
};

export type ConversationLayoutProps = {
  list: ConversationListItem[];
  groups: string[]; // e.g. ["Today", "This month", "Last month", "Older"]
  groupMap: Record<string, ConversationListItem[]>;
  selectedId?: string | null;
  onSelect: (id: string) => void;
  renderConversation?: (item: ConversationListItem | undefined) => React.ReactNode;
  showContactPanel?: boolean;
  renderContactPanel?: () => React.ReactNode;
  filters?: React.ReactNode;
  emptyState?: React.ReactNode;
};

export function ConversationLayout({
  list,
  groups,
  groupMap,
  selectedId,
  onSelect,
  renderConversation,
  showContactPanel,
  renderContactPanel,
  filters,
  emptyState,
}: ConversationLayoutProps) {
  // Search/filter state
  const [search, setSearch] = React.useState("");
  const [sortDesc, setSortDesc] = React.useState(true);

  // Filtered and grouped
  const filteredMap: typeof groupMap = {};
  groups.forEach((g) => {
    filteredMap[g] = (groupMap[g] || []).filter(
      (item) =>
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        (item.lastMessage && item.lastMessage.toLowerCase().includes(search.toLowerCase()))
    );
  });

  // Find selected conversation
  const selected = list.find((c) => c.id === selectedId);

  return (
    <div className="flex h-full min-h-0 w-full bg-[#f7f7f7]">
      {/* Conversation List Panel (middle column) */}
      <div className="flex flex-col min-w-[340px] max-w-[400px] w-[380px] border-r border-gray-200 bg-white h-full">
        {/* Filters and search */}
        <div className="flex items-center gap-2 px-6 pt-6 pb-2 bg-white sticky top-0 z-10">
          <div className="flex-1 flex items-center gap-2">
            <button className="flex items-center gap-1 px-3 py-1.5 rounded-full border border-gray-200 text-sm font-medium bg-white hover:bg-gray-50">
              All <ChevronDown className="w-4 h-4 ml-1" />
            </button>
            <button className="flex items-center gap-1 px-3 py-1.5 rounded-full border border-gray-200 text-sm font-medium bg-white hover:bg-gray-50">
              Team members <ChevronDown className="w-4 h-4 ml-1" />
            </button>
            <button className="flex items-center gap-1 px-3 py-1.5 rounded-full border border-gray-200 text-sm font-medium bg-white hover:bg-gray-50">
              Inbox <ChevronDown className="w-4 h-4 ml-1" />
            </button>
            <button className="flex items-center gap-1 px-3 py-1.5 rounded-full border border-gray-200 text-sm font-medium bg-white hover:bg-gray-50">
              <Filter className="w-4 h-4 mr-1" /> Filter
            </button>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">Newest</span>
            <button
              className="p-1 rounded hover:bg-gray-100"
              onClick={() => setSortDesc((v) => !v)}
              aria-label="Sort"
              type="button"
            >
              {sortDesc ? (
                <ChevronDown className="w-5 h-5 text-gray-700" />
              ) : (
                <ChevronUp className="w-5 h-5 text-gray-700" />
              )}
            </button>
          </div>
        </div>
        {/* Search bar */}
        <div className="px-6 pb-2">
          <div className="relative w-full">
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
        </div>
        {/* Conversation list */}
        <div className="flex-1 min-h-0 overflow-y-auto px-0 pb-2">
          {groups.map((group) =>
            filteredMap[group] && filteredMap[group].length > 0 ? (
              <div key={group} className="mb-2">
                <div className="text-xs text-gray-500 font-semibold px-6 pt-4 pb-2">{group}</div>
                <ul className="flex flex-col gap-0">
                  {filteredMap[group]
                    .sort((a, b) =>
                      sortDesc
                        ? (b.lastTime || "").localeCompare(a.lastTime || "")
                        : (a.lastTime || "").localeCompare(b.lastTime || "")
                    )
                    .map((item) => (
                      <li
                        key={item.id}
                        className={`flex items-center gap-3 border-b border-gray-100 px-6 py-3 cursor-pointer transition rounded-lg ${
                          selectedId === item.id ? "bg-[#eaf4ef]" : "hover:bg-gray-50"
                        }`}
                        tabIndex={0}
                        style={{ minHeight: 64 }}
                        onClick={() => onSelect(item.id)}
                      >
                        <span className="flex items-center justify-center rounded-full bg-gray-200 w-10 h-10 text-gray-500 font-bold text-lg">
                          <Users className="w-6 h-6" />
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-base text-black truncate">{item.name}</span>
                            {item.unread && (
                              <span className="ml-2 flex items-center justify-center rounded-full bg-[#1b8756] text-white text-xs font-bold px-2 py-0.5">
                                New
                              </span>
                            )}
                          </div>
                          <div className="text-sm text-gray-700 truncate">{item.lastMessage}</div>
                        </div>
                        <div className="flex flex-col items-end gap-1 min-w-[60px]">
                          <span className="text-xs text-gray-500">{item.lastTime}</span>
                          {item.meta && (
                            <span className="text-xs text-gray-400">{item.meta}</span>
                          )}
                        </div>
                      </li>
                    ))}
                </ul>
              </div>
            ) : null
          )}
        </div>
      </div>
      {/* Conversation Content Panel (right column) */}
      <div className="flex-1 min-w-0 flex flex-col h-full bg-[#f7f7f7]">
        {!selectedId ? (
          // Empty state
          <div className="flex flex-1 items-center justify-center">
            {emptyState || (
              <div className="flex flex-col items-center">
                <MessageSquare className="w-12 h-12 text-gray-400 mb-4" />
                <div className="text-base text-gray-500">Select a conversation to read.</div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex-1 flex flex-row min-h-0">
            {/* Main conversation area */}
            <div className={`flex-1 min-w-0 bg-white h-full`}>
              {renderConversation ? renderConversation(selected) : null}
            </div>
            {/* Contact panel (optional, rightmost) */}
            {showContactPanel && renderContactPanel && (
              <div
                className="w-[340px] min-w-[280px] max-w-[400px] border-l border-gray-200 bg-white flex flex-col"
                style={{
                  position: "sticky",
                  top: 0,
                  height: "100%",
                  maxHeight: "100%",
                  overflowY: "auto",
                }}
              >
                {renderContactPanel()}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}