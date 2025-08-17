import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ContactsTable } from '@/components/ContactsTable';
import { Plus, Download } from 'lucide-react';
import { useAccount } from '@/context/AccountContext';
import { ContactInspectorPanel } from '@/components/ContactInspectorPanel';
import { Contact } from '@/data/contactsModel';

export default function Contacts() {
  const navigate = useNavigate();
  const { data, updateAccountData } = useAccount();
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);

  useEffect(() => {
    // Expose users to the window object for debugging
    if (typeof window !== 'undefined') {
      (window as any).users = data.users;
    }
  }, [data.users]);

  const handleRowClick = (contact: Contact) => {
    setSelectedContact(contact);
  };

  const handleClosePanel = () => {
    setSelectedContact(null);
  };

  const handleSaveContact = (updatedContact: Contact) => {
    const updatedContacts = data.contacts.map(c => c.id === updatedContact.id ? updatedContact : c);
    updateAccountData({ contacts: updatedContacts });
    setSelectedContact(updatedContact);
  };

  const handleDeleteContact = (contactId: string) => {
    const updatedContacts = data.contacts.filter(c => c.id !== contactId);
    updateAccountData({ contacts: updatedContacts });
    setSelectedContact(null);
  };

  return (
    <div className="flex h-full">
      <div className="flex-1 flex flex-col p-8 overflow-hidden">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-black">Contacts</h1>
          <div className="flex items-center gap-2">
            <Button variant="ghost" onClick={() => navigate('/people/contacts/new')}>
              <Plus className="w-4 h-4 mr-2" />
              Create contact
            </Button>
            <Button variant="outline" onClick={() => navigate('/people/contacts/import')} className="text-blue-600 border-gray-300 hover:text-blue-700">
              <Download className="w-4 h-4 mr-2 text-blue-600" />
              Import contacts
            </Button>
          </div>
        </div>
        <div className="flex-1 overflow-hidden">
          <ContactsTable contacts={data.contacts} onRowClick={handleRowClick} />
        </div>
      </div>
      {selectedContact && (
        <div className="w-[360px] border-l border-gray-200 flex-shrink-0 h-full">
          <ContactInspectorPanel 
            contact={selectedContact} 
            onClose={handleClosePanel}
            onSave={handleSaveContact}
            onDelete={handleDeleteContact}
          />
        </div>
      )}
    </div>
  );
}