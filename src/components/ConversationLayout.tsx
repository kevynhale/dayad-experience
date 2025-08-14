import React from "react";
import { MessageSquare, ChevronDown, Users, Search, Mail, MessageCircle, Smartphone, Facebook, Plus, RotateCcw } from "lucide-react";
import { ConversationPanel } from "./ConversationPanel";

const BG_GRAY = "#f7f7f7";

export type ConversationListItem = {
  id: string;
  name: string;
  number?: string;
  unread?: boolean;
  lastMessage?: string;
  lastTime?: string;
  channel?: string;
  assignedUser?: any;
  contactName?: string;
};

type ConversationLayoutProps = {
  list: ConversationListItem[];
  groups: string[];
  groupMap: Record<string, ConversationListItem[]>;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  renderConversation?: (item: ConversationListItem | undefined) => React.ReactNode;
  showContactPanel?: boolean;
  renderContactPanel?: () => React.ReactNode;
  filters?: React.ReactNode;
  emptyState?: React.ReactNode;
  showSearch?: boolean;
  renderListItem?: (item: ConversationListItem, isSelected: boolean, onClick: () => void) => React.ReactNode;
  noPanelPadding?: boolean;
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
  showSearch = true,
  renderListItem,
  noPanelPadding = false,
}: ConversationLayoutProps) {
  const selected = list.find((c) => c.id === selectedId);

  return (
    <div className="flex h-full min-h-0 w-full" style={{ background: BG_GRAY }}>
      {/* Conversation List Panel (left column) */}
      <div
        className="flex flex-col border-r border-gray-200 bg-white"
        style={{
          width: 340,
          minWidth: 220,
          maxWidth: 380,
          height: "100%",
          overflowY: "auto",
          background: "#fff",
        }}
      >
        {/* Optional search bar */}
        {showSearch && (
          <div className="px-4 pt-6 pb-2">
            <div className="relative">
              <input
                className="w-full border border-gray-300 rounded px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-200"
                placeholder="Search"
                type="text"
                aria-label="Search"
                style={{ fontSize: 15 }}
                // For demo, not wired up
                readOnly
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <Search className="w-5 h-5" />
              </span>
            </div>
          </div>
        )}
        {/* Optional filters */}
        {filters && <div className="px-4">{filters}</div>}
        {/* Conversation list */}
        <div className="flex-1 min-h-0 overflow-y-auto">
          {groups.map((group) =>
            groupMap[group] && groupMap[group].length > 0 ? (
              <div key={group}>
                <div className="text-xs text-gray-500 font-semibold px-4 pt-4 pb-2">{group}</div>
                <ul className="flex flex-col gap-0">
                  {groupMap[group].map((item) =>
                    renderListItem ? (
                      renderListItem(item, selectedId === item.id, () => onSelect(item.id))
                    ) : (
                      <li
                        key={item.id}
                        className={`flex items-center px-4 py-3 cursor-pointer transition rounded-md ${
                          selectedId === item.id ? "bg-[#eaf4ef]" : "hover:bg-gray-100"
                        }`}
                        onClick={() => onSelect(item.id)}
                        tabIndex={0}
                      >
                        <span className="flex items-center justify-center rounded-full bg-gray-200 w-8 h-8 text-gray-500 font-bold text-base mr-3">
                          <Users className="w-5 h-5" />
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-black truncate">{item.name}</div>
                          <div className="text-xs text-gray-500 truncate">{item.lastMessage}</div>
                        </div>
                        {item.unread && (
                          <span className="ml-2 w-2 h-2 rounded-full bg-blue-600" />
                        )}
                      </li>
                    )
                  )}
                </ul>
              </div>
            ) : null
          )}
        </div>
      </div>
      {/* Main conversation area (middle/right) */}
      <div className="flex-1 min-w-0 flex flex-col h-full" style={{ background: BG_GRAY, ...(noPanelPadding ? {} : { paddingTop: 12, paddingRight: 12 }) }}>
        {!selectedId ? (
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
            <div className={`flex-1 min-w-0 bg-white h-full${noPanelPadding ? "" : " pt-3 pr-3 rounded-t-2xl"}`}>
              {renderConversation
                ? renderConversation(selected)
                : <ConversationPanel name={selected?.name || ""} number={selected?.number} />}
            </div>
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