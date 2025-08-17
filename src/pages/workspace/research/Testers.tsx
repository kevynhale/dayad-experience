import React, { useState } from 'react';
import { SharedTable, ColumnDef } from '@/components/workspace/SharedTable';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Calendar } from 'lucide-react';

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
      <span>{row.prototype.title}</span>
    ),
    enableSorting: false,
    enableHiding: false,
    type: 'enum',
    options: PROTOTYPES.map(p => p.title),
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: row => (
      <Badge className={STATUS_LABELS[row.status].color}>
        {STATUS_LABELS[row.status].label}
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

// --- Filter UI components ---
function DropdownSearch({ options, value, onChange, placeholder }: { options: string[], value: string, onChange: (v: string) => void, placeholder?: string }) {
  const [search, setSearch] = useState('');
  const filtered = options.filter(opt => opt.toLowerCase().includes(search.toLowerCase()));
  return (
    <div className="relative">
      <Input
        placeholder={placeholder || "Search..."}
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="pl-3 pr-8 mb-1"
      />
      <div className="absolute z-10 bg-white border rounded shadow w-full max-h-40 overflow-y-auto">
        {filtered.map(opt => (
          <button
            key={opt}
            className={`block w-full text-left px-3 py-1 hover:bg-gray-100 ${value === opt ? 'bg-blue-100' : ''}`}
            onClick={() => { onChange(opt); setSearch(''); }}
            type="button"
          >
            {opt}
          </button>
        ))}
        {filtered.length === 0 && <div className="px-3 py-2 text-gray-400">No results</div>}
      </div>
    </div>
  );
}

function DropdownSelect({ options, value, onChange, placeholder }: { options: string[], value: string, onChange: (v: string) => void, placeholder?: string }) {
  return (
    <select
      className="border border-gray-300 rounded px-2 py-2 text-sm bg-white text-gray-900"
      value={value}
      onChange={e => onChange(e.target.value)}
    >
      <option value="">{placeholder || "All"}</option>
      {options.map(opt => (
        <option key={opt} value={opt}>{opt}</option>
      ))}
    </select>
  );
}

function DateFilter({ value, onChange, type, onTypeChange }: { value: string, onChange: (v: string) => void, type: string, onTypeChange: (t: string) => void }) {
  return (
    <div className="flex items-center gap-2">
      <select
        className="border border-gray-300 rounded px-2 py-2 text-sm bg-white text-gray-900"
        value={type}
        onChange={e => onTypeChange(e.target.value)}
      >
        <option value="on">On</option>
        <option value="before">Before</option>
        <option value="after">After</option>
      </select>
      <div className="relative">
        <Input
          type="date"
          value={value}
          onChange={e => onChange(e.target.value)}
          className="pl-8"
        />
        <Calendar className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
      </div>
    </div>
  );
}

export default function Testers() {
  // Filter state
  const [prototype, setPrototype] = useState('');
  const [status, setStatus] = useState('');
  const [dateType, setDateType] = useState('on');
  const [dateValue, setDateValue] = useState('');

  // Filtering logic
  const filtered = TESTERS.filter(t => {
    let pass = true;
    if (prototype && t.prototype.title !== prototype) pass = false;
    if (status && t.status !== status) pass = false;
    if (dateValue) {
      const filterDate = new Date(dateValue);
      if (dateType === 'on') {
        pass = pass && t.lastTestCompleted.toDateString() === filterDate.toDateString();
      } else if (dateType === 'before') {
        pass = pass && t.lastTestCompleted < filterDate;
      } else if (dateType === 'after') {
        pass = pass && t.lastTestCompleted > filterDate;
      }
    }
    return pass;
  });

  return (
    <div className="p-8 flex flex-col h-full">
      <h1 className="text-3xl font-bold mb-6">Testers</h1>
      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-6 items-end">
        <div>
          <label className="block text-sm font-medium mb-1">Prototype</label>
          <DropdownSelect
            options={PROTOTYPES.map(p => p.title)}
            value={prototype}
            onChange={setPrototype}
            placeholder="All"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Status</label>
          <DropdownSelect
            options={['invited', 'clicked', 'completed']}
            value={status}
            onChange={setStatus}
            placeholder="All"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Date Last Test Completed</label>
          <DateFilter
            value={dateValue}
            onChange={setDateValue}
            type={dateType}
            onTypeChange={setDateType}
          />
        </div>
      </div>
      <SharedTable
        data={filtered}
        columns={columns}
      />
    </div>
  );
}