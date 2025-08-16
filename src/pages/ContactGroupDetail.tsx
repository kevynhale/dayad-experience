import React, { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Search, MoreVertical, ChevronRight } from 'lucide-react';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useAccount } from '@/context/AccountContext';
import { Contact } from '@/data/contactsModel';
import { ContactInspectorPanel } from '@/components/ContactInspectorPanel';

function getInitials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
}

function AddContactsModal({ isOpen, onClose, onAddContacts, existingContactIds }: { isOpen: boolean; onClose: () => void; onAddContacts: (contactIds: string[]) => void; existingContactIds: string[] }) {
  const { data } = useAccount();
  const [step, setStep] = useState(1);
  const [addMethod, setAddMethod] = useState('select');
  const [selectedContactIds, setSelectedContactIds] = useState<string[]>([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const rowsPerPage = 25;

  const availableContacts = useMemo(() => data.contacts.filter(c => c.type === 'Shared' && !existingContactIds.includes(c.id)), [data.contacts, existingContactIds]);

  const filteredContacts = useMemo(() =>
    availableContacts.filter(c =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.toLowerCase().includes(search.toLowerCase())
    ), [availableContacts, search]);

  const total = filteredContacts.length;
  const pageCount = Math.ceil(total / rowsPerPage);
  const pagedContacts = filteredContacts.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  const handleSelectContact = (id: string) => {
    setSelectedContactIds(prev =>
      prev.includes(id) ? prev.filter(contactId => contactId !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    const allIdsOnPage = pagedContacts.map(c => c.id);
    const allSelectedOnPage = allIdsOnPage.every(id => selectedContactIds.includes(id));
    if (allSelectedOnPage) {
      setSelectedContactIds(prev => prev.filter(id => !allIdsOnPage.includes(id)));
    } else {
      setSelectedContactIds(prev => [...new Set([...prev, ...allIdsOnPage])]);
    }
  };

  const isAllSelectedOnPage = pagedContacts.length > 0 && pagedContacts.every(c => selectedContactIds.includes(c.id));

  const resetState = () => {
    setStep(1);
    setAddMethod('select');
    setSelectedContactIds([]);
    setSearch('');
    setPage(1);
  };

  const handleClose = () => {
    resetState();
    onClose();
  };

  const handleAdd = () => {
    onAddContacts(selectedContactIds);
    handleClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl h-[90vh] flex flex-col p-0">
        {step === 1 && (
          <>
            <DialogHeader className="p-6 border-b"><DialogTitle>Add shared contacts</DialogTitle></DialogHeader>
            <div className="p-6 space-y-6">
              <RadioGroup value={addMethod} onValueChange={setAddMethod} className="mt-2 space-y-2">
                <div className="flex items-center space-x-2 p-4 border rounded-md">
                  <RadioGroupItem value="import" id="import" disabled />
                  <Label htmlFor="import" className="w-full"><p>Import shared contacts</p><p className="text-sm text-gray-500">Upload a group of contacts from a CSV file.</p></Label>
                </div>
                <div className="flex items-center space-x-2 p-4 border rounded-md">
                  <RadioGroupItem value="select" id="select" />
                  <Label htmlFor="select" className="w-full"><p>Select existing shared contacts</p><p className="text-sm text-gray-500">Choose who to add from all your contacts.</p></Label>
                </div>
              </RadioGroup>
            </div>
            <DialogFooter className="p-6 border-t mt-auto">
              <Button variant="outline" onClick={handleClose}>Cancel</Button>
              <Button onClick={() => setStep(2)}>Next</Button>
            </DialogFooter>
          </>
        )}
        {step === 2 && (
          <>
            <DialogHeader className="p-6 border-b"><DialogTitle>Add shared contacts</DialogTitle></DialogHeader>
            <div className="p-6 flex-1 flex flex-col overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <div className="relative w-72"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" /><Input placeholder="Search contact" className="pl-10 bg-gray-100 rounded-md border-none" value={search} onChange={(e) => setSearch(e.target.value)} /></div>
                <div className="text-sm font-medium">{selectedContactIds.length} selected</div>
              </div>
              <div className="flex-1 overflow-y-auto border rounded-lg">
                <Table><TableHeader className="sticky top-0 bg-white"><TableRow><TableHead className="w-[50px]"><input type="checkbox" className="w-4 h-4" checked={isAllSelectedOnPage} onChange={handleSelectAll} /></TableHead><TableHead>Name</TableHead><TableHead>Phone number</TableHead><TableHead>Email address</TableHead></TableRow></TableHeader>
                  <TableBody>
                    {pagedContacts.map(contact => (
                      <TableRow key={contact.id}><TableCell><input type="checkbox" className="w-4 h-4" checked={selectedContactIds.includes(contact.id)} onChange={() => handleSelectContact(contact.id)} /></TableCell><TableCell><div className="flex items-center gap-3"><Avatar className="w-8 h-8"><AvatarImage src={contact.avatar} /><AvatarFallback>{getInitials(contact.name)}</AvatarFallback></Avatar><span className="font-medium text-black">{contact.name}</span></div></TableCell><TableCell className="text-black">{contact.phone}</TableCell><TableCell className="text-black">{contact.email}</TableCell></TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <div className="flex items-center justify-between mt-4 text-sm">
                <div>Rows per page: <select value={rowsPerPage} className="ml-2 border rounded-md px-2 py-1"><option value={25}>25</option></select></div>
                <div>{`${(page - 1) * rowsPerPage + 1}-${Math.min(page * rowsPerPage, total)} of ${total}`}</div>
                <div className="flex items-center gap-2"><Button variant="ghost" size="sm" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>&lt;</Button><span>Page {page} of {pageCount}</span><Button variant="ghost" size="sm" onClick={() => setPage(p => Math.min(pageCount, p + 1))} disabled={page === pageCount}>&gt;</Button></div>
              </div>
            </div>
            <DialogFooter className="p-6 border-t">
              <Button variant="outline" onClick={handleClose}>Cancel</Button>
              <Button onClick={handleAdd}>Add shared contacts</Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function RenameGroupModal({ isOpen, onClose, onSave, currentName }: { isOpen: boolean; onClose: () => void; onSave: (newName: string) => void; currentName: string }) {
  const [name, setName] = useState(currentName);
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader><DialogTitle>Rename this group</DialogTitle></DialogHeader>
        <div className="py-4"><Label htmlFor="group-name">Group name</Label><Input id="group-name" value={name} onChange={(e) => setName(e.target.value)} /></div>
        <DialogFooter><Button variant="outline" onClick={onClose}>Cancel</Button><Button onClick={() => { onSave(name); onClose(); }}>Save changes</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default function ContactGroupDetail() {
  const { groupId } = useParams<{ groupId: string }>();
  const { data, updateAccountData } = useAccount();
  const [group, setGroup] = useState(() => data.contactGroups.find(g => g.id === groupId));
  const [search, setSearch] = useState('');
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isRenameModalOpen, setIsRenameModalOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(25);

  const contactsInGroup = useMemo(() => {
    if (!group) return [];
    return data.contacts.filter(c => group.contacts.includes(c.id));
  }, [group, data.contacts]);

  const filteredContacts = useMemo(() =>
    contactsInGroup.filter(c =>
      c.name.toLowerCase().includes(search.toLowerCase())
    ), [contactsInGroup, search]);

  const total = filteredContacts.length;
  const pageCount = Math.ceil(total / rowsPerPage);
  const pagedContacts = filteredContacts.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  const handleSaveContact = (updatedContact: Contact) => {
    const updatedContacts = data.contacts.map(c => c.id === updatedContact.id ? updatedContact : c);
    updateAccountData({ contacts: updatedContacts });
    setSelectedContact(updatedContact);
  };

  const handleDeleteContact = (contactId: string) => {
    const updatedContacts = data.contacts.filter(c => c.id !== contactId);
    const updatedGroupContacts = group ? group.contacts.filter(id => id !== contactId) : [];
    const updatedGroups = data.contactGroups.map(g => g.id === groupId ? { ...g, contacts: updatedGroupContacts } : g);
    updateAccountData({ contacts: updatedContacts, contactGroups: updatedGroups });
    setGroup(updatedGroups.find(g => g.id === groupId));
    setSelectedContact(null);
  };

  const handleAddContacts = (contactIds: string[]) => {
    if (!group) return;
    const updatedGroupContacts = [...new Set([...group.contacts, ...contactIds])];
    const updatedGroups = data.contactGroups.map(g => g.id === groupId ? { ...g, contacts: updatedGroupContacts } : g);
    updateAccountData({ contactGroups: updatedGroups });
    setGroup(updatedGroups.find(g => g.id === groupId));
  };

  const handleRenameGroup = (newName: string) => {
    if (!group) return;
    const updatedGroups = data.contactGroups.map(g => g.id === groupId ? { ...g, name: newName } : g);
    updateAccountData({ contactGroups: updatedGroups });
    setGroup(updatedGroups.find(g => g.id === groupId));
  };

  if (!group) return <div>Group not found</div>;

  return (
    <div className="flex h-full">
      <div className="flex-1 flex flex-col p-8 overflow-hidden">
        <div className="flex items-center text-sm text-gray-500 mb-2">
          <Link to="/people/contact-groups" className="hover:underline">Groups</Link>
          <ChevronRight className="w-4 h-4 mx-1" />
          <span className="text-black">{group.name}</span>
        </div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-black">{group.name}</h1>
            <p className="text-gray-600 mt-1">{group.contacts.length} contacts</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => setIsAddModalOpen(true)}>Add shared contacts</Button>
            <Popover>
              <PopoverTrigger asChild><Button variant="ghost" size="icon"><MoreVertical className="w-5 h-5" /></Button></PopoverTrigger>
              <PopoverContent className="w-40 p-1">
                <Button variant="ghost" className="w-full justify-start" onClick={() => setIsRenameModalOpen(true)}>Rename group</Button>
                <Button variant="ghost" className="w-full justify-start text-red-600 hover:text-red-600 hover:bg-red-50">Delete group</Button>
              </PopoverContent>
            </Popover>
          </div>
        </div>
        <div className="relative w-72 mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input placeholder="Search" className="pl-10 bg-gray-100 rounded-md border-none" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="flex-1 overflow-y-auto border border-gray-200 rounded-lg">
          <Table>
            <TableHeader className="sticky top-0 bg-white"><TableRow><TableHead className="w-[50px]"><input type="checkbox" className="w-4 h-4" /></TableHead><TableHead>Name</TableHead><TableHead>Phone number</TableHead><TableHead>Email address</TableHead><TableHead>Type</TableHead></TableRow></TableHeader>
            <TableBody>
              {pagedContacts.map(contact => (
                <TableRow key={contact.id} onClick={() => setSelectedContact(contact)} className="cursor-pointer">
                  <TableCell><input type="checkbox" className="w-4 h-4" onClick={(e) => e.stopPropagation()} /></TableCell>
                  <TableCell><div className="flex items-center gap-3"><Avatar className="w-8 h-8"><AvatarImage src={contact.avatar} /><AvatarFallback>{getInitials(contact.name)}</AvatarFallback></Avatar><span className="font-medium text-black">{contact.name}</span></div></TableCell>
                  <TableCell className="text-black">{contact.phone}</TableCell>
                  <TableCell className="text-black">{contact.email}</TableCell>
                  <TableCell className="text-black">{contact.type}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="flex items-center justify-between mt-4 text-sm">
          <div>
            Rows per page:
            <select
              value={rowsPerPage}
              onChange={(e) => setRowsPerPage(Number(e.target.value))}
              className="ml-2 border rounded-md px-2 py-1"
            >
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
          </div>
          <div>{`${(page - 1) * rowsPerPage + 1}-${Math.min(page * rowsPerPage, total)} of ${total}`}</div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>&lt;</Button>
            <span>Page {page} of {pageCount}</span>
            <Button variant="ghost" size="sm" onClick={() => setPage(p => Math.min(pageCount, p + 1))} disabled={page === pageCount}>&gt;</Button>
          </div>
        </div>
      </div>
      {selectedContact && (
        <div className="w-[360px] border-l border-gray-200 flex-shrink-0 h-full">
          <ContactInspectorPanel contact={selectedContact} onClose={() => setSelectedContact(null)} onSave={handleSaveContact} onDelete={handleDeleteContact} />
        </div>
      )}
      <AddContactsModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} onAddContacts={handleAddContacts} existingContactIds={group.contacts} />
      <RenameGroupModal isOpen={isRenameModalOpen} onClose={() => setIsRenameModalOpen(false)} onSave={handleRenameGroup} currentName={group.name} />
    </div>
  );
}