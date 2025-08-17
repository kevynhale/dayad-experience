import React, { useState } from 'react';
import { SharedTable, ColumnDef } from '@/components/workspace/SharedTable';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Plus, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Dialog, DialogContent, DialogHeader, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { TableFiltersBar } from '@/components/workspace/TableFiltersBar';
import { Checkbox } from '@/components/ui/checkbox';

// Mock data for cohorts and contacts
const PROTOTYPES = [
  { id: 'p1', title: 'Onboarding Flow' },
  { id: 'p2', title: 'Billing Redesign' },
  { id: 'p3', title: 'Mobile Nav' },
];

const COHORTS = [
  {
    id: 'c1',
    name: 'Early Adopters',
    type: 'Static',
    contacts: 12,
    prototypes: [PROTOTYPES[0], PROTOTYPES[2]],
  },
  {
    id: 'c2',
    name: 'Spanish Speakers',
    type: 'Dynamic',
    contacts: 8,
    prototypes: [PROTOTYPES[1]],
  },
  {
    id: 'c3',
    name: 'Churned Users',
    type: 'Dynamic',
    contacts: 5,
    prototypes: [],
  },
];

// Mock testers data (matches testers table)
const MOCK_TESTERS = Array.from({ length: 30 }).map((_, i) => ({
  id: `ct${i + 1}`,
  name: `Contact ${i + 1}`,
  email: `contact${i + 1}@example.com`,
  phone: `+1 555-000-${String(i + 1).padStart(4, '0')}`,
  status: i % 3 === 0 ? 'invited' : i % 3 === 1 ? 'clicked' : 'completed',
  lastTestCompleted: new Date(Date.now() - 86400000 * (i + 1)),
}));

const testerColumns: ColumnDef<typeof MOCK_TESTERS[0]>[] = [
  {
    accessorKey: 'name',
    header: 'Name',
    cell: row => <span className="font-medium">{row.name}</span>,
  },
  {
    accessorKey: 'email',
    header: 'Email',
    cell: row => row.email,
  },
  {
    accessorKey: 'phone',
    header: 'Phone',
    cell: row => row.phone,
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: row => (
      <Badge
        className={
          row.status === 'completed'
            ? 'bg-green-100 text-green-700 border border-green-200'
            : row.status === 'clicked'
            ? 'bg-yellow-100 text-yellow-700 border border-yellow-200'
            : 'bg-blue-100 text-blue-700 border border-blue-200'
        }
      >
        {row.status.charAt(0).toUpperCase() + row.status.slice(1)}
      </Badge>
    ),
  },
  {
    accessorKey: 'lastTestCompleted',
    header: 'Date Last Test Completed',
    cell: row => row.lastTestCompleted ? new Date(row.lastTestCompleted).toLocaleDateString() : '',
  },
];

// Cohorts table columns
const columns: ColumnDef<typeof COHORTS[0]>[] = [
  {
    accessorKey: 'name',
    header: 'Cohort Name',
    cell: row => (
      <Link to="#" className="text-blue-600 hover:underline font-medium">{row.name}</Link>
    ),
  },
  {
    accessorKey: 'contacts',
    header: 'Number of Contacts',
    cell: row => row.contacts,
  },
  {
    accessorKey: 'prototypes',
    header: 'Assigned Prototypes',
    cell: row => (
      <div className="flex flex-wrap gap-1">
        {row.prototypes.length === 0 ? (
          <span className="text-gray-400">—</span>
        ) : (
          row.prototypes.map((proto: any) => (
            <Link
              key={proto.id}
              to={`/goto-workspace/prototypes`}
              className="inline-block"
            >
              <Badge variant="secondary" className="bg-blue-100 text-blue-700 border border-blue-200">{proto.title}</Badge>
            </Link>
          ))
        )}
      </div>
    ),
  },
];

// --- Modal for creating a group ---
function CreateGroupModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [cohortType, setCohortType] = useState<'Static' | 'Dynamic'>('Static');
  const [name, setName] = useState('');
  const [selectedContacts, setSelectedContacts] = useState<string[]>([]);
  const [filters, setFilters] = useState<any[]>([]);

  // For static: table with selection
  const handleToggleContact = (id: string) => {
    setSelectedContacts(prev =>
      prev.includes(id) ? prev.filter(cid => cid !== id) : [...prev, id]
    );
  };

  // For dynamic: filters bar
  const filterableColumns = [
    { key: "name", label: "Name", type: "string" },
    { key: "email", label: "Email", type: "string" },
    { key: "phone", label: "Phone", type: "string" },
    { key: "status", label: "Status", type: "enum", options: ['invited', 'clicked', 'completed'] },
  ];

  // Modal content
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        className="max-w-3xl w-full p-0 overflow-hidden"
        style={{
          maxHeight: 'calc(100vh - 150px)',
          maxWidth: 'calc(100vw - 150px)',
          height: 'auto',
          width: 'auto',
          minWidth: 0,
        }}
      >
        <div className="flex flex-col h-full" style={{ maxHeight: 'calc(100vh - 150px)' }}>
          {/* Header with name field and type toggle (fixed position) */}
          <div
            className="flex items-center justify-between px-8 pt-6 pb-4 border-b"
            style={{
              position: 'sticky',
              top: 0,
              background: '#fff',
              zIndex: 10,
            }}
          >
            <div className="flex items-center gap-4">
              <Button
                variant={cohortType === 'Static' ? 'secondary' : 'outline'}
                onClick={() => setCohortType('Static')}
                size="sm"
              >
                Static
              </Button>
              <Button
                variant={cohortType === 'Dynamic' ? 'secondary' : 'outline'}
                onClick={() => setCohortType('Dynamic')}
                size="sm"
              >
                Dynamic
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <Input
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Cohort name"
                className="w-64"
              />
              <button className="ml-2 p-1 rounded hover:bg-gray-100" aria-label="Close" onClick={onClose}>
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>
          </div>
          {/* Body */}
          <div className="flex-1 min-h-0 overflow-y-auto px-8 py-6" style={{ maxHeight: 'calc(100vh - 270px)' }}>
            {cohortType === 'Dynamic' ? (
              <div>
                <TableFiltersBar
                  filters={filters}
                  setFilters={setFilters}
                  filterableColumns={filterableColumns}
                />
                <div className="mt-8 text-gray-500 text-sm">
                  <span>Contacts matching these filters will be included in this cohort.</span>
                </div>
              </div>
            ) : (
              <div>
                <div className="mb-4 text-gray-700 font-medium">Select contacts to include in this cohort:</div>
                <div className="border rounded-lg overflow-hidden">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="p-2 text-left"></th>
                        {testerColumns.map(col => (
                          <th key={String(col.accessorKey)} className="p-2 text-left">{col.header}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {MOCK_TESTERS.map(tester => (
                        <tr key={tester.id} className="border-b last:border-b-0">
                          <td className="p-2">
                            <Checkbox
                              checked={selectedContacts.includes(tester.id)}
                              onCheckedChange={() => handleToggleContact(tester.id)}
                              aria-label={`Select ${tester.name}`}
                            />
                          </td>
                          {testerColumns.map(col => (
                            <td key={String(col.accessorKey)} className="p-2">
                              {col.cell ? col.cell(tester) : String(tester[col.accessorKey as keyof typeof tester] ?? '')}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mt-2 text-xs text-gray-500">{selectedContacts.length} selected</div>
              </div>
            )}
          </div>
          {/* Footer */}
          <DialogFooter className="px-8 py-4 border-t flex justify-end gap-2">
            <Button variant="outline" onClick={onClose}>Cancel</Button>
            <Button disabled={!name.trim()} onClick={onClose}>Save</Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function TesterCohorts() {
  const [cohortType, setCohortType] = useState<'Static' | 'Dynamic'>('Static');
  const [modalOpen, setModalOpen] = useState(false);

  // Filter cohorts by type
  const filteredCohorts = COHORTS.filter(c => c.type === cohortType);

  return (
    <div className="p-8 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold mb-0">Cohorts</h1>
        <Button onClick={() => setModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Create group
        </Button>
      </div>
      <div className="flex items-center gap-2 mb-4">
        <Button
          variant={cohortType === 'Static' ? 'secondary' : 'outline'}
          onClick={() => setCohortType('Static')}
          size="sm"
        >
          Static
        </Button>
        <Button
          variant={cohortType === 'Dynamic' ? 'secondary' : 'outline'}
          onClick={() => setCohortType('Dynamic')}
          size="sm"
        >
          Dynamic
        </Button>
      </div>
      <div className="flex-1 overflow-hidden">
        <SharedTable
          data={filteredCohorts}
          columns={columns}
        />
      </div>
      <CreateGroupModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}