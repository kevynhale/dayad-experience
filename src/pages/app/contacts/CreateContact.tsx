import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ChevronDown, Plus, Calendar, X } from 'lucide-react';
import { faker } from '@faker-js/faker';
import { useAccount } from '@/context/AccountContext';
import { CustomField } from '@/data/customFieldsModel';

export default function CreateContact() {
  const navigate = useNavigate();
  const { data, updateAccountData } = useAccount();
  const [showMore, setShowMore] = useState(false);
  
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [customFieldValues, setCustomFieldValues] = useState<Record<string, string>>({});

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
      customFields: customFieldValues,
    };

    const updatedContacts = [newContact, ...data.contacts];
    updateAccountData({ contacts: updatedContacts as any });
    
    navigate('/app/contacts');
  };

  const handleCustomFieldChange = (id: string, value: string) => {
    setCustomFieldValues(prev => ({ ...prev, [id]: value }));
  };

  const renderCustomField = (field: CustomField) => {
    switch (field.type) {
      case 'Date':
        return (
          <div className="relative">
            <Input 
              id={field.id} 
              placeholder="MM/DD/YYYY" 
              value={customFieldValues[field.id] || ''}
              onChange={(e) => handleCustomFieldChange(field.id, e.target.value)}
            />
            <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          </div>
        );
      case 'Yes/No':
        return (
          <div className="flex items-center space-x-4 pt-2">
            <div className="flex items-center space-x-2">
              <input type="radio" id={`${field.id}-yes`} name={field.id} value="Yes" onChange={(e) => handleCustomFieldChange(field.id, e.target.value)} />
              <Label htmlFor={`${field.id}-yes`}>Yes</Label>
            </div>
            <div className="flex items-center space-x-2">
              <input type="radio" id={`${field.id}-no`} name={field.id} value="No" onChange={(e) => handleCustomFieldChange(field.id, e.target.value)} />
              <Label htmlFor={`${field.id}-no`}>No</Label>
            </div>
          </div>
        );
      default:
        return <Input 
          id={field.id} 
          value={customFieldValues[field.id] || ''}
          onChange={(e) => handleCustomFieldChange(field.id, e.target.value)}
        />;
    }
  };

  const customFields = data.customFields || [];
  const visibleCustomFields = showMore ? customFields : customFields.slice(0, 6);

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
              {visibleCustomFields.map(field => (
                 <div key={field.id} className="space-y-1">
                   <Label htmlFor={field.id}>{field.name}</Label>
                   {renderCustomField(field)}
                 </div>
               ))}
            </div>
            {customFields.length > 6 && (
              <button onClick={() => setShowMore(!showMore)} className="flex items-center gap-1 text-sm text-blue-600 mt-4">
                <ChevronDown className={`w-4 h-4 transition-transform ${showMore ? 'rotate-180' : ''}`} />
                {showMore ? 'Show less' : 'Show more'}
              </button>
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
                <Button variant="link" className="p-0 h-auto text-green-600 mt-2"><Plus className="w-4 h-4 mr-1" />Add phone number</Button>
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
                <Button variant="link" className="p-0 h-auto text-green-600 mt-2"><Plus className="w-4 h-4 mr-1" />Add email address</Button>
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
                <Button variant="link" className="p-0 h-auto text-green-600 mt-2"><Plus className="w-4 h-4 mr-1" />Add address</Button>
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
        <Button variant="outline" onClick={() => navigate('/app/contacts')}>Discard</Button>
        <Button disabled={isSaveDisabled} onClick={handleSave} className="bg-[#1b8756] hover:bg-[#176e47]">Save</Button>
      </div>
    </div>
  );
}