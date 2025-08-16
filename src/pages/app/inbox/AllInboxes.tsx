import React, { useState, useMemo, useEffect } from "react";
import { ConversationLayout, ConversationListItem as ConversationListItemType } from "@/components/ConversationLayout";
import { ConversationContent } from "@/components/ConversationContent";
import { User, MessageSquare } from "lucide-react";
import { ConversationFilters } from "@/components/ConversationFilters";
import { useInboxFilter } from "@/context/InboxFilterContext";
import { useConversations } from "@/context/ConversationContext";
import { ConversationListItem } from "@/components/ConversationListItem";

const GROUPS = ["Today", "Yesterday", "This month", "Last month"];

export default function AllInboxes() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showContactPanel, setShowContactPanel] = useState(false);
  const { status, setStatus, team, setTeam, inbox, setInbox } = useInboxFilter();
  const { conversations, setConversations } = useConversations();

  const filteredConversations = useMemo(() => {
    return conversations
      .filter(c => c.status === 'open')
      .filter(c => {
        if (status === 'unread' && !c.unread) return false;
        if (team.length > 0) {
          if (team.includes('unassigned') && c.assignedUser) return false;
          if (!team.includes('unassigned') && (!c.assignedUser || !team.includes(c.assignedUser.id.toString()))) return false;
        }
        if (inbox.length > 0 && !inbox.includes(c.inboxId.toString())) return false;
        return true;
      });
  }, [conversations, status, team, inbox]);

  const groupMap = useMemo(() => {
    return filteredConversations.reduce((acc, item) => {
      const group = item.group || "Other";
      if (!acc[group]) acc[group] = [];
      acc[group].push(item);
      return acc;
    }, {} as Record<string, ConversationListItemType[]>);
  }, [filteredConversations]);

  function renderConversation(item?: ConversationListItemType) {
    if (!item) return null;
    return <ConversationContent 
      item={item}
      onBack={() => setSelectedId(null)}
    />;
  }

  function renderContactPanel() {
    return (
      <div className="flex flex-col items-center justify-center h-full px-6">
        <span className="flex items-center justify-center rounded-full bg-gray-200 w-16 h-16 mb-4">
          <User className="w-8 h-8 text-gray-500" />
        </span>
        <div className="text-lg font-bold text-black mb-1">Contact Panel</div>
        <div className="text-base text-gray-600">Contact details and actions go here.</div>
      </div>
    );
  }

  function handleToggleUnread(id: string) {
    setConversations(prev =>
      prev.map(conv =>
        conv.id === id ? { ...conv, unread: !conv.unread } : conv
      )
    );
  }

  const handleSelect = (id: string | null) => {
    if (id) {
      setConversations(prev =>
        prev.map(c => (c.id === id ? { ...c, unread: false } : c))
      );
    }
    setSelectedId(id);
    setShowContactPanel(false);
  };

  return (
    <ConversationLayout
      list={filteredConversations}
      groups={GROUPS}
      groupMap={groupMap}
      selectedId={selectedId}
      onSelect={handleSelect}
      renderConversation={renderConversation}
      showContactPanel={showContactPanel}
      renderContactPanel={renderContactPanel}
      filters={<ConversationFilters status={status} setStatus={setStatus} team={team} setTeam={setTeam} inbox={inbox} setInbox={setInbox} />}
      emptyState={
        <div className="flex flex-col items-center">
          <span className="flex items-center justify-center rounded-full bg-gray-200 w-16 h-16 mb-4">
            <User className="w-8 h-8 text-gray-500" />
          </span>
          <div className="text-base text-gray-500">Select a conversation to read.</div>
        </div>
      }
      showSearch={false}
      renderListItem={(item, isSelected, onClick) => (
        <ConversationListItem
          item={item}
          isSelected={isSelected}
          onClick={onClick}
          onToggleUnread={handleToggleUnread}
        />
      )}
    />
  );
}