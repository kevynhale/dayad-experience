import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { X } from 'lucide-react';
import { Contact } from '@/data/contactsModel';
import { faker } from '@faker-js/faker';

type CreateContactPanelProps = {
  initialPhone: string;
  onSave: (newContact: Contact) => void;
  onClose: () => void;
};

export function CreateContactPanel({ initialPhone, onSave, onClose }: CreateContactPanelProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState(initialPhone);
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [website, setWebsite] = useState('');
  const [birthday, setBirthday] = useState('');
  const [notes, setNotes] = useState('');

  const handleSave = () => {
    const newContact: Contact = {
      id: faker.string.uuid(),
      name: `${firstName.trim()} ${lastName.trim()}`.trim(),
      type: 'Shared',
      phone,
      email,
      avatar: faker.image.avatar(),
      // In a real app, you'd save these extra fields too
    };
    onSave(newContact);
  };

  return (
    <div className="flex flex-col h-full bg-white border-l border-gray-200 w-[360px]">
      <header className="p-4 border-b border-gray-200 flex items-center justify-between">
        <h2 className="font-semibold">Create contact</h2>
        <Button variant="ghost" size="icon" className="w-8 h-8" onClick={onClose}><X className="w-5 h-5" /></Button>
      </header>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div><Label htmlFor="first-name">First name</Label><Input id="first-name" value={firstName} onChange={e => setFirstName(e.target.value)} /></div>
          <div><Label htmlFor="last-name">Last name</Label><Input id="last-name" value={lastName} onChange={e => setLastName(e.target.value)} /></div>
        </div>
        <div><Label htmlFor="title">Title</Label><Input id="title" value={title} onChange={e => setTitle(e.target.value)} /></div>
        <div><Label htmlFor="company">Company</Label><Input id="company" value={company} onChange={e => setCompany(e.target.value)} /></div>
        <div><Label htmlFor="website">Website URL</Label><Input id="website" value={website} onChange={e => setWebsite(e.target.value)} /></div>
        <div><Label htmlFor="birthday">Birthday</Label><Input id="birthday" placeholder="MM/DD/YYYY" value={birthday} onChange={e => setBirthday(e.target.value)} /></div>
        <div><Label htmlFor="phone">Phone</Label><Input id="phone" value={phone} onChange={e => setPhone(e.target.value)} /></div>
        <div><Label htmlFor="email">Email address</Label><Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} /></div>
        <div><Label htmlFor="notes">Notes</Label><Textarea id="notes" value={notes} onChange={e => setNotes(e.target.value)} /></div>
      </div>
      <footer className="p-4 border-t border-gray-200 flex justify-end gap-2">
        <Button variant="outline" onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave} disabled={!firstName.trim()}>Save</Button>
      </footer>
    </div>
  );
}