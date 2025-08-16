import React, { useState, useEffect } from 'react';
import { Contact } from '@/data/contactsModel';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { X, ExternalLink, MoreVertical, ChevronUp, ChevronDown, User, Briefcase, Globe, Phone, Mail, StickyNote, Tag } from 'lucide-react';
import { useAccount } from '@/context/AccountContext';

function getInitials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
}

type ContactInspectorPanelProps = {
  contact: Contact | null;
  onClose: () => void;
  onSave: (updatedContact: Contact) => void;
  onDelete: (contactId: string) => void;
};

export function ContactInspectorPanel({ contact, onClose, onSave, onDelete }: ContactInspectorPanelProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedContact, setEditedContact] = useState<Contact | null>(contact);
  const [infoOpen, setInfoOpen] = useState(true);
  const [notesOpen, setNotesOpen] = useState(true);
  const [customFieldsOpen, setCustomFieldsOpen] = useState(true);
  const { data } = useAccount();

  useEffect(() => {
    setEditedContact(contact);
    if (!contact) {
      setIsEditing(false);
    }
  }, [contact]);

  if (!contact || !editedContact) return null;

  const handleSave = () => {
    onSave(editedContact);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedContact(contact);
    setIsEditing(false);
  };

  const handleInputChange = (field: keyof Contact, value: string) => {
    setEditedContact(prev => prev ? { ...prev, [field]: value } : null);
  };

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
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex justify-end mb-4">
          <Button variant="ghost" size="icon" className="w-8 h-8" onClick={onClose}><X className="w-5 h-5" /></Button>
        </div>
        <div className="flex flex-col items-center text-center">
          <Avatar className="w-20 h-20 text-3xl mb-3">
            <AvatarImage src={contact.avatar} />
            <AvatarFallback>{getInitials(contact.name)}</AvatarFallback>
          </Avatar>
          <h2 className="text-2xl font-bold">{contact.name}</h2>
          <p className="text-gray-500">Chief Factors Developer, "Schroeder, Schinner and Roberts"</p>
          <div className="flex items-center gap-2 mt-3">
            <Button variant="outline" size="icon"><ExternalLink className="w-4 h-4" /></Button>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" size="icon"><MoreVertical className="w-4 h-4" /></Button>
              </PopoverTrigger>
              <PopoverContent className="w-40 p-1">
                <Button variant="ghost" className="w-full justify-start text-red-600 hover:text-red-600 hover:bg-red-50" onClick={() => onDelete(contact.id)}>Delete</Button>
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {isEditing ? (
          // Edit Mode
          <div className="space-y-4">
            <div><Label htmlFor="name">Name</Label><Input id="name" value={editedContact.name} onChange={(e) => handleInputChange('name', e.target.value)} /></div>
            <div><Label htmlFor="email">Email</Label><Input id="email" type="email" value={editedContact.email} onChange={(e) => handleInputChange('email', e.target.value)} /></div>
            <div><Label htmlFor="phone">Phone</Label><Input id="phone" type="tel" value={editedContact.phone} onChange={(e) => handleInputChange('phone', e.target.value)} /></div>
            {/* Add other editable fields here */}
          </div>
        ) : (
          // View Mode
          <>
            <div className="border rounded-lg">
              <button onClick={() => setInfoOpen(!infoOpen)} className="w-full flex items-center justify-between p-3 font-semibold">Contact information {infoOpen ? <ChevronUp /> : <ChevronDown />}</button>
              {infoOpen && <div className="p-3 border-t">{renderField(User, "Name", contact.name)}{renderField(Mail, "Email", contact.email)}{renderField(Phone, "Phone", contact.phone)}</div>}
            </div>
            <div className="border rounded-lg">
              <button onClick={() => setNotesOpen(!notesOpen)} className="w-full flex items-center justify-between p-3 font-semibold">Notes {notesOpen ? <ChevronUp /> : <ChevronDown />}</button>
              {notesOpen && <div className="p-3 border-t text-sm text-gray-500">No notes yet.</div>}
            </div>
            <div className="border rounded-lg">
              <button onClick={() => setCustomFieldsOpen(!customFieldsOpen)} className="w-full flex items-center justify-between p-3 font-semibold">Custom Fields {customFieldsOpen ? <ChevronUp /> : <ChevronDown />}</button>
              {customFieldsOpen && (
                <div className="p-3 border-t">
                  {customFields.map(field => renderField(Tag, field.name, contact.customFields?.[field.id]))}
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <div className="p-6 border-t border-gray-200">
        {isEditing ? (
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={handleCancel}>Cancel</Button>
            <Button onClick={handleSave}>Save</Button>
          </div>
        ) : (
          <Button className="w-full" onClick={() => setIsEditing(true)}>Edit contact</Button>
        )}
      </div>
    </div>
  );
}