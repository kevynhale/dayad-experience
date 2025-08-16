import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ChevronDown, Plus, Calendar, X } from 'lucide-react';
import { faker } from '@faker-js/faker';
import { useAccount } from '@/context/AccountContext';

export default function CreateContact() {
  const navigate = useNavigate();
  const { data, resetAccountData } = useAccount();
  const [showMore, setShowMore] = useState(false);
  
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const isSaveDisabled = !firstName.trim();

  const handleSave = () => {
    if (isSaveDisabled) return;

    const newContact = {
      id: faker.string.uuid(),
      name: `${firstName.trim()} ${lastName.trim()}`.trim(),
      type: 'Shared' as const,
      phone: phone,
      email: email,
      avatar: faker.image.avatar(),
    };

    // This is a temporary solution for the demo to show the new contact.
    // In a real app, you would call an API to save the contact.
    // We will just force a regeneration of data for now.
    // A better solution would be to update the context directly.
    data.contacts.unshift(newContact);
    resetAccountData(); // This will trigger a re-render with the new contact
    
    navigate('/people/contacts');
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-8 overflow-y-auto flex-1">
        <h1 className="text-3xl font-bold mb-8">New shared contact</h1>
        
        <div className="max-w-3xl space-y-8">
          <section>
            <h2 className="text-xl font-semibold mb-4 border-b pb-2">Personal details</h2>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-1">
                <Label htmlFor="first-name">First name</Label>
                <Input 
                  id="first-name" 
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="last-name">Last name</Label>
                <Input 
                  id="last-name" 
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="birthday">Birthday</Label>
                <div className="relative">
                  <Input id="birthday" placeholder="MM/DD/YYYY" />
                  <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                </div>
              </div>
              <div className="space-y-1">
                <Label htmlFor="company">Company</Label>
                <Input id="company" />
              </div>
              <div className="space-y-1">
                <Label htmlFor="title">Title/Role</Label>
                <Input id="title" />
              </div>
              <div className="space-y-1">
                <Label htmlFor="website">Website URL</Label>
                <Input id="website" />
              </div>
            </div>
            <button onClick={() => setShowMore(!showMore)} className="flex items-center gap-1 text-sm text-blue-600 mt-4">
              <ChevronDown className={`w-4 h-4 transition-transform ${showMore ? 'rotate-180' : ''}`} />
              {showMore ? 'Show less' : 'Show more'}
            </button>
            {showMore && (
              <div className="grid grid-cols-2 gap-6 mt-4">
                 {/* Hardcoded custom fields from screenshot */}
                 <div className="space-y-1"><Label>bla123</Label><Input /></div>
                 <div className="space-y-1"><Label>Preferred Vehicle Format</Label><Input /></div>
                 <div className="space-y-1"><Label>1000000001</Label><Input /></div>
                 <div className="space-y-1"><Label>Testing Rene2</Label><div className="relative"><Input placeholder="MM/DD/YYYY" /><Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" /></div></div>
                 <div className="space-y-1"><Label>Next Appointment</Label><div className="relative"><Input placeholder="MM/DD/YYYY" /><Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" /></div></div>
                 <div className="space-y-1"><Label>Vehicle Make</Label><Input /></div>
              </div>
            )}
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 border-b pb-2">Contact information</h2>
            <div className="space-y-4">
              <div>
                <Label>Phone number</Label>
                <div className="flex items-center gap-2">
                  <Input 
                    placeholder="Default" 
                    className="flex-1" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                  <Input placeholder="Ext." className="w-20" />
                  <select className="border rounded-md px-3 py-2"><option>Work</option></select>
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600 mt-2"><Plus className="w-4 h-4 mr-1" />Add phone number</Button>
              </div>
              <div>
                <Label>Email address</Label>
                <div className="flex items-center gap-2">
                  <Input 
                    className="flex-1" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <select className="border rounded-md px-3 py-2"><option>Work</option></select>
                  <button><X className="w-4 h-4 text-gray-500" /></button>
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600 mt-2"><Plus className="w-4 h-4 mr-1" />Add email address</Button>
              </div>
              <div>
                <Label>Address</Label>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Input placeholder="Street address" className="flex-1" />
                    <select className="border rounded-md px-3 py-2"><option>Work</option></select>
                  </div>
                  <Input placeholder="Apt or suite" />
                  <div className="grid grid-cols-2 gap-2">
                    <Input placeholder="City" />
                    <Input placeholder="State/Province" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Input placeholder="Country" />
                    <Input placeholder="Zip/Postal code" />
                  </div>
                </div>
                <Button variant="link" className="p-0 h-auto text-blue-600 mt-2"><Plus className="w-4 h-4 mr-1" />Add address</Button>
              </div>
              <div>
                <Label htmlFor="notes">Notes</Label>
                <Textarea id="notes" className="min-h-[100px]" maxLength={280} />
                <p className="text-xs text-gray-500 text-right mt-1">0/280</p>
              </div>
            </div>
          </section>
        </div>
      </div>

      <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 flex justify-end gap-2">
        <Button variant="outline" onClick={() => navigate('/people/contacts')}>Discard</Button>
        <Button disabled={isSaveDisabled} onClick={handleSave}>Save</Button>
      </div>
    </div>
  );
}