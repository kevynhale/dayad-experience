import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Contact } from '@/data/contactsModel';

type ContactPanelState = {
  isOpen: boolean;
  mode: 'info' | 'create' | null;
  contact?: Contact;
  conversation?: { id: string; number: string };
};

type ContactPanelContextType = {
  contactPanel: ContactPanelState;
  openContactInfo: (contact: Contact, conversationId: string) => void;
  openCreateContact: (conversation: { id: string; number: string }) => void;
  closeContactPanel: () => void;
};

const ContactPanelContext = createContext<ContactPanelContextType | undefined>(undefined);

export function ContactPanelProvider({ children }: { children: ReactNode }) {
  const [contactPanel, setContactPanel] = useState<ContactPanelState>({ isOpen: false, mode: null });

  const openContactInfo = (contact: Contact, conversationId: string) => {
    const conversation = { id: conversationId, number: contact.phone };
    setContactPanel({ isOpen: true, mode: 'info', contact, conversation });
  };

  const openCreateContact = (conversation: { id: string; number: string }) => {
    setContactPanel({ isOpen: true, mode: 'create', conversation, contact: undefined });
  };

  const closeContactPanel = () => {
    setContactPanel({ isOpen: false, mode: null, contact: undefined, conversation: undefined });
  };

  return (
    <ContactPanelContext.Provider value={{ contactPanel, openContactInfo, openCreateContact, closeContactPanel }}>
      {children}
    </ContactPanelContext.Provider>
  );
}

export function useContactPanel() {
  const context = useContext(ContactPanelContext);
  if (!context) {
    throw new Error('useContactPanel must be used within a ContactPanelProvider');
  }
  return context;
}