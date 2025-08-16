import React, { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { ContactGroupsTable } from '@/components/ContactGroupsTable';
import { CreateGroupModal } from '@/components/CreateGroupModal';
import { useAccount } from '@/context/AccountContext';
import { ContactGroup } from '@/data/contactGroupsModel';
import { faker } from '@faker-js/faker';

export default function ContactGroups() {
  const { data, resetAccountData } = useAccount();
  const [groups, setGroups] = useState<ContactGroup[]>(data.contactGroups || []);
  const [isModalOpen, setIsModalOpen] = useState(false);

  React.useEffect(() => {
    setGroups(data.contactGroups || []);
  }, [data.contactGroups]);

  const handleCreateGroup = (newGroupData: { name: string; contacts: string[] }) => {
    const newGroup: ContactGroup = {
      id: faker.string.uuid(),
      name: newGroupData.name,
      dateCreated: new Date(),
      createdBy: data.users[0]?.name || 'Admin', // Default to first user
      contacts: newGroupData.contacts,
    };
    setGroups(prev => [newGroup, ...prev]);
    // In a real app, you'd update the context/backend here.
    // For the demo, we can just add to local state.
    setIsModalOpen(false);
  };

  return (
    <div className="p-8 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-black">Groups</h1>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Create group
        </Button>
      </div>
      <p className="text-gray-600 mb-6">Keep your shared contacts organized by grouping them together.</p>
      <div className="flex-1 overflow-hidden">
        <ContactGroupsTable groups={groups} />
      </div>
      <CreateGroupModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreateGroup={handleCreateGroup}
      />
    </div>
  );
}