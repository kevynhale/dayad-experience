import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ContactsTable } from '@/components/ContactsTable';
import { Plus } from 'lucide-react';

export default function Contacts() {
  const navigate = useNavigate();

  return (
    <div className="p-8 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Contacts</h1>
        <div className="flex items-center gap-2">
          <Button onClick={() => navigate('/people/contacts/new')}>
            <Plus className="w-4 h-4 mr-2" />
            Create contact
          </Button>
          <Button variant="outline" onClick={() => navigate('/people/contacts/import')}>
            Import contacts
          </Button>
        </div>
      </div>
      <div className="flex-1 overflow-hidden">
        <ContactsTable />
      </div>
    </div>
  );
}