import React, { useState, useMemo, useEffect } from "react";
import { ConversationLayout, ConversationListItem as ConversationListItemType } from "@/components/ConversationLayout";
import { ConversationContent } from "@/components/ConversationContent";
import { User, MessageSquare } from "lucide-react";
import { ConversationFilters } from "@/components/ConversationFilters";
import { useInboxFilter } from "@/context/InboxFilterContext";
import { useConversations } from "@/context/ConversationContext";
import { ConversationListItem } from "@/components/ConversationListItem";
import { useAccount } from "@/context/AccountContext";
import { Contact } from "@/data/contactsModel";
import { ConversationContactPanel } from "@/components/ConversationContactPanel";
import { CreateContactPanel } from "@/components/CreateContactPanel";

const GROUPS = ["Today", "Yesterday", "This month", "Last month"];

export default function AllInboxes() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { status, setStatus, team, setTeam, inbox, setInbox } = useInboxFilter();
  const { conversations, setConversations } = useConversations();
  const { data, updateAccountData } = useAccount();

  const [contactPanel, setContactPanel] = useState<{
    isOpen: boolean;
    mode: 'info' | 'create' | null;
    contact?: Contact;
  }>({ isOpen: false, mode: null });

  const filteredConversations = useMemo(() => {
    return conversations
      .filter(c => c.status === 'open')
      .map(c => {
        const contact = data.contacts.find(contact => contact.id === c.contactId);
        return {
          ...c,
          name: contact ? contact.name : c.name,
        };
      })
      .filter(c => {
        if (status === 'unread' && !c.unread) return false;
        if (team.length > 0) {
          if (team.includes('unassigned') && c.assignedUser) return false;
          if (!team.includes('unassigned') && (!c.assignedUser || !team.includes(c.assignedUser.id.toString()))) return false;
        }
        if (inbox.length > 0 && !inbox.includes(c.inboxId.toString())) return false;
        return true;
      });
  }, [conversations, status, team, inbox, data.contacts]);

  const groupMap = filteredConversations.reduce((acc, item) => {
    const group = item.group || "Other";
    if (!acc[group]) acc[group] = [];
    acc[group].push(item);
    return acc;
  }, {} as Record<string, ConversationListItemType[]>);

  const handleOpenContactInfo = (contact: Contact) => {
    setContactPanel({ isOpen: true, mode: 'info', contact });
  };
  
  const handleOpenCreateContact = () => {
    setContactPanel({ isOpen: true, mode: 'create' });
  };

  const handleCloseContactPanel = () => {
    setContactPanel({ isOpen: false, mode: null });
  };

  const handleCreateContactSave = (newContact: Contact) => {
    updateAccountData({ contacts: [newContact, ...data.contacts] });
    setConversations(prev => prev.map(c => c.id === selectedId ? { ...c, contactId: newContact.id } : c));
    setContactPanel({ isOpen: true, mode: 'info', contact: newContact });
  };

  const handleUnlinkContact = () => {
    setConversations(prev => prev.map(c => c.id === selectedId ? { ...c, contactId: null } : c));
    handleCloseContactPanel();
  };

  function renderConversation(item?: ConversationListItemType) {
    if (!item) return null;
    return <ConversationContent 
      item={item}
      onBack={() => setSelectedId(null)}
      onOpenContactPanel={handleOpenContactInfo}
      onOpenCreateContact={handleOpenCreateContact}
    />;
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
      // Mark as read
      setConversations(prev =>
        prev.map(c => (c.id === id ? { ...c, unread: false } : c))
      );
    }
    
    // Set the new selected conversation
    setSelectedId(id);

    // If the panel is already open, update its content
    if (contactPanel.isOpen && id) {
      const newSelectedConversation = conversations.find(c => c.id === id);
      if (newSelectedConversation) {
        const contact = data.contacts.find(c => c.id === newSelectedConversation.contactId);
        if (contact) {
          setContactPanel({ isOpen: true, mode: 'info', contact });
        } else {
          setContactPanel({ isOpen: true, mode: 'create' });
        }
      }
    } else if (!id) {
        // If we are deselecting, close the panel
        setContactPanel({ isOpen: false, mode: null });
    }
  };

  const selectedConversation = conversations.find(c => c.id === selectedId);

  return (
    <div className="flex h-full">
      <ConversationLayout
        list={filteredConversations}
        groups={GROUPS}
        groupMap={groupMap}
        selectedId={selectedId}
        onSelect={handleSelect}
        renderConversation={renderConversation}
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
      {contactPanel.isOpen && (
        <div className="pt-3 pr-3">
          {contactPanel.mode === 'info' && contactPanel.contact ? (
            <ConversationContactPanel contact={contactPanel.contact} onClose={handleCloseContactPanel} onUnlink={handleUnlinkContact} />
          ) : contactPanel.mode === 'create' && selectedConversation ? (
            <CreateContactPanel initialPhone={selectedConversation.number} onSave={handleCreateContactSave} onClose={handleCloseContactPanel} />
          ) : null}
        </div>
      )}
    </div>
  );
}