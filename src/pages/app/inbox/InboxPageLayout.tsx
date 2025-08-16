import React from 'react';
import { Outlet } from 'react-router-dom';
import { ContactPanelProvider, useContactPanel } from '@/context/ContactPanelContext';
import { ConversationContactPanel } from '@/components/ConversationContactPanel';
import { CreateContactPanel } from '@/components/CreateContactPanel';
import { useConversations } from '@/context/ConversationContext';
import { useAccount } from '@/context/AccountContext';
import { Contact } from '@/data/contactsModel';

function InboxPageContent() {
  const { contactPanel, closeContactPanel, openContactInfo } = useContactPanel();
  const { setConversations } = useConversations();
  const { data, updateAccountData } = useAccount();

  const handleCreateContactSave = (newContact: Contact) => {
    updateAccountData({ contacts: [newContact, ...data.contacts] });
    if (contactPanel.conversation) {
      setConversations(prev => prev.map(c => c.id === contactPanel.conversation?.id ? { ...c, contactId: newContact.id } : c));
    }
    // After creating, switch to the info panel for the new contact
    if (contactPanel.conversation) {
      openContactInfo(newContact, contactPanel.conversation.id);
    } else {
      closeContactPanel();
    }
  };

  const handleUnlinkContact = () => {
    if (contactPanel.conversation) {
        setConversations(prev => prev.map(c => c.id === contactPanel.conversation?.id ? { ...c, contactId: null } : c));
    }
    closeContactPanel();
  };

  return (
    <div className="flex h-full">
      <div className="flex-1 min-w-0">
        <Outlet />
      </div>
      {contactPanel.isOpen && (
        <div className="pt-3 pr-3">
          {contactPanel.mode === 'info' && contactPanel.contact ? (
            <ConversationContactPanel contact={contactPanel.contact} onClose={closeContactPanel} onUnlink={handleUnlinkContact} />
          ) : contactPanel.mode === 'create' && contactPanel.conversation ? (
            <CreateContactPanel initialPhone={contactPanel.conversation.number} onSave={handleCreateContactSave} onClose={closeContactPanel} />
          ) : null}
        </div>
      )}
    </div>
  );
}

export default function InboxPageLayout() {
  return (
    <ContactPanelProvider>
      <InboxPageContent />
    </ContactPanelProvider>
  );
}