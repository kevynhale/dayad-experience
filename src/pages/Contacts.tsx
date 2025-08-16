import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ContactsTable } from '@/components/ContactsTable';
import { Plus, Download } from 'lucide-react';
import { useAccount } from '@/context/AccountContext';

export default function Contacts() {
  const navigate = useNavigate();
  const { data } = useAccount();

  return (
    <div className="p-8 flex flex-col h-full">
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
        <ContactsTable contacts={data.contacts} />
      </div>
    </div>
  );
}