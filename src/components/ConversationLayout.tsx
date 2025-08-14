import React from "react";
import { MessageSquare, ChevronDown, Users, Search, Mail, MessageCircle, Smartphone, Facebook, Plus, RotateCcw } from "lucide-react";
import { ConversationPanel } from "./ConversationPanel";

// Add missing BG_GRAY definition
const BG_GRAY = "#f7f7f7";

// ...rest of imports and types unchanged...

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
  // ...existing code unchanged...

  const selected = list.find((c) => c.id === selectedId);

  // ...rest of code unchanged...

  return (
    <div className="flex h-full min-h-0 w-full" style={{ background: BG_GRAY }}>
      {/* Conversation List Panel (middle column) */}
      {/* ...unchanged... */}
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
              <ConversationPanel
                name={selected?.name || ""}
                number={selected?.number}
              />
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