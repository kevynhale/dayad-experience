import React, { useState, useMemo } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Search } from 'lucide-react';
import { useAccount } from '@/context/AccountContext';

function getInitials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
}

type CreateGroupModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onCreateGroup: (group: { name: string; contacts: string[] }) => void;
};

export function CreateGroupModal({ isOpen, onClose, onCreateGroup }: CreateGroupModalProps) {
  const { data } = useAccount();
  const [step, setStep] = useState(1);
  const [groupName, setGroupName] = useState('');
  const [addMethod, setAddMethod] = useState('select');
  const [selectedContactIds, setSelectedContactIds] = useState<string[]>([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const rowsPerPage = 25;

  const sharedContacts = useMemo(() => data.contacts.filter(c => c.type === 'Shared'), [data.contacts]);

  const filteredContacts = useMemo(() =>
    sharedContacts.filter(c =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.toLowerCase().includes(search.toLowerCase())
    ), [sharedContacts, search]);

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
    setGroupName('');
    setAddMethod('select');
    setSelectedContactIds([]);
    setSearch('');
    setPage(1);
  };

  const handleClose = () => {
    resetState();
    onClose();
  };

  const handleCreate = () => {
    onCreateGroup({ name: groupName, contacts: selectedContactIds });
    handleClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className={step === 1 ? "sm:max-w-lg" : "max-w-4xl h-[90vh] flex flex-col p-0"}>
        {step === 1 && (
          <>
            <DialogHeader className="p-6 text-center">
              <DialogTitle className="text-xl">Create a new group</DialogTitle>
            </DialogHeader>
            <div className="px-6 py-2 space-y-6">
              <div>
                <Label htmlFor="group-name" className="text-sm font-medium">Group name</Label>
                <Input id="group-name" value={groupName} onChange={(e) => setGroupName(e.target.value)} className="mt-1" />
              </div>
              <div>
                <Label className="text-sm font-medium">How do you want to add contacts to your group?</Label>
                <RadioGroup value={addMethod} onValueChange={setAddMethod} className="mt-4 space-y-4">
                  <div className="flex items-start space-x-3">
                    <RadioGroupItem value="import" id="import" disabled className="mt-1" />
                    <Label htmlFor="import" className="font-normal cursor-not-allowed opacity-50">
                      <p className="font-semibold text-black">Import shared contacts</p>
                      <p className="text-sm text-gray-500">Upload a group of contacts from a CSV file.</p>
                    </Label>
                  </div>
                  <div className="flex items-start space-x-3">
                    <RadioGroupItem value="select" id="select" className="mt-1" />
                    <Label htmlFor="select" className="font-normal">
                      <p className="font-semibold text-black">Select existing shared contacts</p>
                      <p className="text-sm text-gray-500">Choose who to add from all your contacts.</p>
                    </Label>
                  </div>
                </RadioGroup>
              </div>
            </div>
            <DialogFooter className="p-6 justify-end">
              <Button variant="ghost" onClick={handleClose}>Cancel</Button>
              <Button onClick={() => setStep(2)} disabled={!groupName.trim()}>Next</Button>
            </DialogFooter>
          </>
        )}
        {step === 2 && (
          <>
            <DialogHeader className="p-6 border-b">
              <DialogTitle>Add shared contacts</DialogTitle>
            </DialogHeader>
            <div className="p-6 flex-1 flex flex-col overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <div className="relative w-72">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    placeholder="Search contact"
                    className="pl-10 bg-gray-100 rounded-md border-none"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                <div className="text-sm font-medium">{selectedContactIds.length} selected</div>
              </div>
              <div className="flex-1 overflow-y-auto border rounded-lg">
                <Table>
                  <TableHeader className="sticky top-0 bg-white">
                    <TableRow>
                      <TableHead className="w-[50px]"><input type="checkbox" className="w-4 h-4" checked={isAllSelectedOnPage} onChange={handleSelectAll} /></TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Phone number</TableHead>
                      <TableHead>Email address</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {pagedContacts.map(contact => (
                      <TableRow key={contact.id}>
                        <TableCell><input type="checkbox" className="w-4 h-4" checked={selectedContactIds.includes(contact.id)} onChange={() => handleSelectContact(contact.id)} /></TableCell>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="w-8 h-8">
                              <AvatarImage src={contact.avatar} />
                              <AvatarFallback>{getInitials(contact.name)}</AvatarFallback>
                            </Avatar>
                            <span className="font-medium text-black">{contact.name}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-black">{contact.phone}</TableCell>
                        <TableCell className="text-black">{contact.email}</TableCell>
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
                    className="ml-2 border rounded-md px-2 py-1"
                  >
                    <option value={25}>25</option>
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
            <DialogFooter className="p-6 border-t">
              <Button variant="outline" onClick={handleClose}>Cancel</Button>
              <Button onClick={handleCreate}>Create group</Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}