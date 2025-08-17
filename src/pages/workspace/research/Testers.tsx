import React, { useState } from 'react';
import { SharedTable, ColumnDef } from '@/components/workspace/SharedTable';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';

// --- Demo/mock data ---
const PROTOTYPES = [
  { id: 'p1', title: 'Onboarding Flow' },
  { id: 'p2', title: 'Billing Redesign' },
  { id: 'p3', title: 'Mobile Nav' },
];
const TESTERS = [
  {
    id: 'tester1',
    name: 'Jane Doe',
    avatar: '',
    email: 'jane@example.com',
    prototype: PROTOTYPES[0],
    status: 'invited',
    lastTestCompleted: new Date(Date.now() - 86400000 * 2),
  },
  {
    id: 'tester2',
    name: 'John Smith',
    avatar: '',
    email: 'john@example.com',
    prototype: PROTOTYPES[1],
    status: 'clicked',
    lastTestCompleted: new Date(Date.now() - 86400000 * 10),
  },
  {
    id: 'tester3',
    name: 'Emily Lee',
    avatar: '',
    email: 'emily@example.com',
    prototype: PROTOTYPES[2],
    status: 'completed',
    lastTestCompleted: new Date(Date.now() - 86400000 * 1),
  },
];

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  invited: { label: 'Invited', color: 'bg-blue-100 text-blue-700 border border-blue-200' },
  clicked: { label: 'Clicked', color: 'bg-yellow-100 text-yellow-700 border border-yellow-200' },
  completed: { label: 'Completed', color: 'bg-green-100 text-green-700 border border-green-200' },
};

const columns: ColumnDef<typeof TESTERS[0]>[] = [
  {
    accessorKey: 'avatar',
    header: '',
    cell: row => (
      <Avatar className="w-8 h-8">
        <AvatarImage src={row.avatar} />
        <AvatarFallback>{row.name.split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase()}</AvatarFallback>
      </Avatar>
    ),
  },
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
    accessorKey: 'prototype',
    header: 'Prototype',
    cell: row => (
      <Badge className={STATUS_LABELS[row.status].color}>
        {row.prototype.title} - {STATUS_LABELS[row.status].label}
      </Badge>
    ),
    enableSorting: false,
    enableHiding: false,
    type: 'enum',
    options: ['invited', 'clicked', 'completed'],
  },
  {
    accessorKey: 'lastTestCompleted',
    header: 'Date Last Test Completed',
    cell: row => row.lastTestCompleted ? row.lastTestCompleted.toLocaleDateString() : '',
    type: 'date',
  },
];

function dateFilterComponent({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex items-center gap-2">
      <Input
        type="date"
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-36"
      />
    </div>
  );
}

export default function Testers() {
  const [filters, setFilters] = useState<Record<string, any>>({});

  // Filtering logic for prototype status and date
  const filtered = TESTERS.filter(t => {
    let pass = true;
    if (filters.prototype && filters.prototype.length && filters.prototype[0] !== 'all') {
      pass = pass && filters.prototype.includes(t.status);
    }
    if (filters.lastTestCompleted && filters.lastTestCompleted.length && filters.lastTestCompleted[0]) {
      const filterDate = new Date(filters.lastTestCompleted[0]);
      if (filters.lastTestCompletedType === 'before') {
        pass = pass && t.lastTestCompleted < filterDate;
      } else if (filters.lastTestCompletedType === 'after') {
        pass = pass && t.lastTestCompleted > filterDate;
      }
    }
    return pass;
  });

  return (
    <div className="p-8 flex flex-col h-full">
      <h1 className="text-3xl font-bold mb-6">Testers</h1>
      <SharedTable
        data={filtered}
        columns={columns}
        filterableColumns={[
          { key: 'prototype', label: 'Prototype Status' },
          { key: 'lastTestCompleted', label: 'Date Last Test Completed' },
        ]}
      />
    </div>
  );
}