import React, { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Plus, MoreVertical, X } from 'lucide-react';
import { useAccount } from '@/context/AccountContext';
import { CustomField, CustomFieldType } from '@/data/customFieldsModel';
import { faker } from '@faker-js/faker';

function AddCustomFieldModal({ isOpen, onClose, onSave }: { isOpen: boolean; onClose: () => void; onSave: (field: Omit<CustomField, 'id' | 'dateCreated'>) => void; }) {
  const [name, setName] = useState('');
  const [type, setType] = useState<CustomFieldType>('Text');

  const handleSave = () => {
    if (name.trim()) {
      onSave({ name: name.trim(), type });
      onClose();
      setName('');
      setType('Text');
    }
  };

  const renderPreview = () => {
    return (
      <div className="space-y-1">
        <Label>{name || 'New field name'}</Label>
        {type === 'Text' && <Input disabled />}
        {type === 'Date' && <Input type="date" disabled />}
        {type === 'Yes/No' && <div className="flex items-center space-x-2"><input type="radio" disabled /><Label>Yes</Label><input type="radio" disabled /><Label>No</Label></div>}
        {type === 'Link' && <Input type="url" disabled />}
      </div>
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>New custom field</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-8 py-4">
          <div>
            <div className="space-y-4">
              <div>
                <Label>Type</Label>
                <Tabs value={type} onValueChange={(v) => setType(v as CustomFieldType)} className="mt-1">
                  <TabsList>
                    <TabsTrigger value="Text">Text</TabsTrigger>
                    <TabsTrigger value="Date">Date</TabsTrigger>
                    <TabsTrigger value="Yes/No">Yes/No</TabsTrigger>
                    <TabsTrigger value="Link">Link</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
              <div>
                <Label htmlFor="field-name">Name</Label>
                <Input
                  id="field-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={50}
                />
                <p className="text-xs text-gray-500 text-right mt-1">{name.length}/50</p>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="font-semibold mb-4">Preview</h3>
            {renderPreview()}
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSave} disabled={!name.trim()}>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default function CustomFields() {
  const { data, updateAccountData } = useAccount();
  const [customFields, setCustomFields] = useState<CustomField[]>(data.customFields || []);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(25);

  React.useEffect(() => {
    setCustomFields(data.customFields || []);
  }, [data.customFields]);

  const filteredFields = useMemo(() =>
    customFields.filter(field =>
      field.name.toLowerCase().includes(search.toLowerCase())
    ), [customFields, search]);

  const total = filteredFields.length;
  const pageCount = Math.ceil(total / rowsPerPage);
  const pagedFields = filteredFields.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  const handleAddField = (field: Omit<CustomField, 'id' | 'dateCreated'>) => {
    const newField: CustomField = {
      ...field,
      id: faker.string.uuid(),
      dateCreated: new Date(),
    };
    const updatedFields = [...customFields, newField];
    setCustomFields(updatedFields);
    updateAccountData({ customFields: updatedFields });
  };

  return (
    <div className="p-8 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-black">Custom fields</h1>
          <p className="text-gray-600 mt-2">Capture more details that matter by adding extra profile fields to contacts across your organization.</p>
          <p className="text-gray-600">These fields are synced from your CRM. You can only change how they're displayed for your team.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add custom field
        </Button>
      </div>
      <div className="relative w-72 mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <Input
          placeholder="Search custom field"
          className="pl-10 bg-gray-100 rounded-md border-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="flex-1 overflow-y-auto border border-gray-200 rounded-lg">
        <Table>
          <TableHeader className="sticky top-0 bg-white">
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Date created</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pagedFields.map(field => (
              <TableRow key={field.id}>
                <TableCell className="font-medium text-black">{field.name}</TableCell>
                <TableCell className="text-black">{field.type}</TableCell>
                <TableCell className="text-black">{field.dateCreated.toLocaleDateString()}</TableCell>
                <TableCell>
                  <Button variant="ghost" size="icon" className="w-8 h-8">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </TableCell>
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
      <AddCustomFieldModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleAddField}
      />
    </div>
  );
}