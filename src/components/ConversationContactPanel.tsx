import React, { useState } from 'react';
import { Contact } from '@/data/contactsModel';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { X, ExternalLink, MoreVertical, ChevronUp, ChevronDown, User, Mail, Phone, Tag } from 'lucide-react';
import { useAccount } from '@/context/AccountContext';

function getInitials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
}

type ConversationContactPanelProps = {
  contact: Contact;
  onClose: () => void;
  onUnlink: () => void;
};

export function ConversationContactPanel({ contact, onClose, onUnlink }: ConversationContactPanelProps) {
  const [infoOpen, setInfoOpen] = useState(true);
  const [customFieldsOpen, setCustomFieldsOpen] = useState(true);
  const { data } = useAccount();

  const customFields = data.customFields || [];

  const renderField = (Icon: React.ElementType, label: string, value: React.ReactNode) => (
    <div className="flex items-start gap-3 py-2">
      <Icon className="w-4 h-4 text-gray-500 mt-1" />
      <div className="flex-1">
        <div className="text-xs text-gray-500">{label}</div>
        <div className="text-sm text-black">{value || '--'}</div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-white border-l border-gray-200 w-[360px]">
      <header className="p-6 border-b border-gray-200">
        <div className="flex justify-end mb-4">
          <Button variant="ghost" size="icon" className="w-8 h-8" onClick={onClose}><X className="w-5 h-5" /></Button>
        </div>
        <div className="flex flex-col items-center text-center">
          <Avatar className="w-20 h-20 text-3xl mb-3">
            <AvatarImage src={contact.avatar} />
            <AvatarFallback>{getInitials(contact.name)}</AvatarFallback>
          </Avatar>
          <h2 className="text-2xl font-bold">{contact.name}</h2>
          <p className="text-gray-500">Shared contact</p>
          <div className="mt-3">
            <Button variant="outline" onClick={onUnlink}>Unlink contact</Button>
          </div>
        </div>
      </header>
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        <div className="border rounded-lg">
          <button onClick={() => setInfoOpen(!infoOpen)} className="w-full flex items-center justify-between p-3 font-semibold">Contact information {infoOpen ? <ChevronUp /> : <ChevronDown />}</button>
          {infoOpen && <div className="p-3 border-t">{renderField(User, "Name", contact.name)}{renderField(Mail, "Email", contact.email)}{renderField(Phone, "Phone", contact.phone)}</div>}
        </div>
        <div className="border rounded-lg">
          <button onClick={() => setCustomFieldsOpen(!customFieldsOpen)} className="w-full flex items-center justify-between p-3 font-semibold">Custom Fields {customFieldsOpen ? <ChevronUp /> : <ChevronDown />}</button>
          {customFieldsOpen && (
            <div className="p-3 border-t">
              {customFields.map(field => renderField(Tag, field.name, contact.customFields?.[field.id]))}
            </div>
          )}
        </div>
      </div>
      <footer className="p-6 border-t border-gray-200">
        <Button className="w-full bg-[#1b8756] hover:bg-[#176e47]">Edit contact</Button>
      </footer>
    </div>
  );
}