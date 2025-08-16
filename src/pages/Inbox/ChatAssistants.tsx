import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { ChatAssistantsTable } from '@/components/ChatAssistantsTable';
import { useAccount } from '@/context/AccountContext';
import { ChatAssistant } from '@/data/chatAssistantsModel';
import { faker } from '@faker-js/faker';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export default function ChatAssistants() {
  const { data, updateAccountData } = useAccount();
  const [chatAssistants, setChatAssistants] = useState<ChatAssistant[]>(data.chatAssistants || []);
  const [assistantToDelete, setAssistantToDelete] = useState<ChatAssistant | null>(null);

  useEffect(() => {
    setChatAssistants(data.chatAssistants || []);
  }, [data.chatAssistants]);

  const handleDelete = (assistantId: string) => {
    const assistant = chatAssistants.find(a => a.id === assistantId);
    setAssistantToDelete(assistant || null);
  };

  const confirmDelete = () => {
    if (assistantToDelete) {
      const updatedAssistants = chatAssistants.filter(a => a.id !== assistantToDelete.id);
      setChatAssistants(updatedAssistants);
      
      const updatedInboxes = data.inboxes.map(inbox => {
        if (inbox.settings.chatAssistant.assistantId === assistantToDelete.id) {
          return { ...inbox, settings: { ...inbox.settings, chatAssistant: { ...inbox.settings.chatAssistant, assistantId: null } } };
        }
        return inbox;
      });

      updateAccountData({ chatAssistants: updatedAssistants, inboxes: updatedInboxes });
      setAssistantToDelete(null);
    }
  };

  const handleDuplicate = (assistantId: string) => {
    const assistant = chatAssistants.find(a => a.id === assistantId);
    if (assistant) {
      const newAssistant: ChatAssistant = {
        ...assistant,
        id: faker.string.uuid(),
        name: `${assistant.name} [Copy]`,
      };
      const updatedAssistants = [...chatAssistants, newAssistant];
      setChatAssistants(updatedAssistants);
      updateAccountData({ chatAssistants: updatedAssistants });
    }
  };

  const handleAssign = (assistantId: string, inboxIds: number[]) => {
    const updatedInboxes = data.inboxes.map(inbox => {
      // If this inbox is now selected, assign the assistant
      if (inboxIds.includes(inbox.id)) {
        return { ...inbox, settings: { ...inbox.settings, chatAssistant: { ...inbox.settings.chatAssistant, assistantId } } };
      }
      // If this inbox was previously assigned to this assistant but is no longer selected, unassign it
      if (inbox.settings.chatAssistant.assistantId === assistantId && !inboxIds.includes(inbox.id)) {
        return { ...inbox, settings: { ...inbox.settings, chatAssistant: { ...inbox.settings.chatAssistant, assistantId: null } } };
      }
      return inbox;
    });
    updateAccountData({ inboxes: updatedInboxes });
  };

  const inboxesUsingAssistant = assistantToDelete
    ? (data.inboxes || []).filter(inbox => inbox?.settings?.chatAssistant?.assistantId === assistantToDelete.id)
    : [];

  return (
    <div className="p-8 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-black">Chat assistants</h1>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Add chat assistant
        </Button>
      </div>
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6 flex items-center gap-6">
        <div className="flex-1">
          <h2 className="text-xl font-semibold mb-2">Try the improved chat assistant</h2>
          <p className="text-gray-700">Build flows to instantly answer common questions, automate your customer messaging, and reduce team workload!</p>
        </div>
        <img src="https://i.imgur.com/8ZQ1vYg.png" alt="Chat assistant illustration" className="w-48 h-auto" />
      </div>
      <div className="flex-1 overflow-hidden">
        <ChatAssistantsTable
          chatAssistants={chatAssistants}
          onDelete={handleDelete}
          onDuplicate={handleDuplicate}
          onAssign={handleAssign}
        />
      </div>
      <AlertDialog open={!!assistantToDelete} onOpenChange={() => setAssistantToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete chat assistant?</AlertDialogTitle>
            <AlertDialogDescription>
              {inboxesUsingAssistant.length > 0 ? (
                <>
                  <p>These inbox queues are currently using {assistantToDelete?.name}:</p>
                  <ul className="list-disc pl-5 mt-2">
                    {inboxesUsingAssistant.map(inbox => <li key={inbox.id}>{inbox.name}</li>)}
                  </ul>
                </>
              ) : (
                `Are you sure you want to delete "${assistantToDelete?.name}"? This action cannot be undone.`
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-red-600 hover:bg-red-700">Delete chat assistant</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}