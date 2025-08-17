import React, { useState } from 'react';
import { SharedTable, ColumnDef } from '@/components/workspace/SharedTable';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Plus, Mail, Bot } from 'lucide-react';
import { TableFiltersBar } from '@/components/workspace/TableFiltersBar';

// --- Demo/mock data ---
const PROTOTYPES = [
  { id: 'p1', title: 'Onboarding Flow' },
  { id: 'p2', title: 'Billing Redesign' },
  { id: 'p3', title: 'Mobile Nav' },
];

const LIFECYCLES = ['unqualified', 'lead', 'active', 'churned'] as const;
const LANGUAGES = ['en', 'es', 'fr', 'pt'];
const COUNTRIES = ['US', 'CA', 'BR', 'FR'];

function randomFrom<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function makeTester(base: any, idx: number) {
  const lifecycle = randomFrom(LIFECYCLES);
  const language = randomFrom(LANGUAGES);
  const country = randomFrom(COUNTRIES);
  let accountName: string | undefined = undefined;
  let accountId: string | undefined = undefined;
  if (lifecycle === "active") {
    accountName = `Account ${idx + 1}`;
    accountId = `acc-${1000 + idx}`;
  }
  return {
    ...base,
    lifecycle,
    language,
    country,
    ...(lifecycle === "active" ? { accountName, accountId } : {}),
  };
}

const TESTERS = [
  makeTester({
    id: 'tester1',
    name: 'Jane Doe',
    avatar: '',
    email: 'jane@example.com',
    prototypes: [PROTOTYPES[0]],
    status: 'invited',
    lastTestCompleted: new Date(Date.now() - 86400000 * 2),
  }, 0),
  makeTester({
    id: 'tester2',
    name: 'John Smith',
    avatar: '',
    email: 'john@example.com',
    prototypes: [PROTOTYPES[1]],
    status: 'clicked',
    lastTestCompleted: new Date(Date.now() - 86400000 * 10),
  }, 1),
  makeTester({
    id: 'tester3',
    name: 'Emily Lee',
    avatar: '',
    email: 'emily@example.com',
    prototypes: [PROTOTYPES[2]],
    status: 'completed',
    lastTestCompleted: new Date(Date.now() - 86400000 * 1),
  }, 2),
  // Add a few more for variety
  ...Array.from({ length: 7 }).map((_, i) =>
    makeTester({
      id: `tester${i + 4}`,
      name: `Test User ${i + 4}`,
      avatar: '',
      email: `test${i + 4}@example.com`,
      prototypes: [randomFrom(PROTOTYPES)],
      status: randomFrom(['invited', 'clicked', 'completed']),
      lastTestCompleted: new Date(Date.now() - 86400000 * (i + 3)),
    }, i + 3)
  ),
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
    accessorKey: 'lifecycle',
    header: 'Lifecycle',
    cell: row => <span className="capitalize">{row.lifecycle}</span>,
  },
  {
    accessorKey: 'language',
    header: 'Language',
    cell: row => row.language,
  },
  {
    accessorKey: 'country',
    header: 'Country',
    cell: row => row.country,
  },
  {
    accessorKey: 'accountName',
    header: 'Account Name',
    cell: row => row.accountName || '-',
  },
  {
    accessorKey: 'accountId',
    header: 'Account ID',
    cell: row => row.accountId || '-',
  },
  {
    accessorKey: 'prototypes',
    header: 'Prototypes',
    cell: row => (
      <div className="flex flex-wrap gap-1">
        {row.prototypes.map((proto: any) => (
          <Link
            key={proto.id}
            to={`/goto-workspace/prototypes`}
            className="inline-block"
          >
            <Badge variant="secondary" className="bg-blue-100 text-blue-700 border border-blue-200">{proto.title}</Badge>
          </Link>
        ))}
      </div>
    ),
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
    type: 'status',
    options: ['invited', 'clicked', 'completed'],
  },
  {
    accessorKey: 'lastTestCompleted',
    header: 'Date Last Test Completed',
    cell: row => row.lastTestCompleted ? row.lastTestCompleted.toLocaleDateString() : '',
    type: 'date',
  },
];

export default function Testers() {
  const [inviteOpen, setInviteOpen] = useState(false);
  const [filters, setFilters] = useState<any[]>([]);

  // Bulk actions for testers
  const selectActions = [
    {
      label: "Send Email",
      icon: <Mail className="w-4 h-4" />,
      onClick: (rows: typeof TESTERS) => {
        const emails = rows.map(r => r.email).join(", ");
        alert(`Send email to: ${emails}`);
      },
    },
    {
      label: "Add to Prototype",
      icon: <Bot className="w-4 h-4" />,
      onClick: (rows: typeof TESTERS) => {
        alert(`Add ${rows.length} tester(s) to a prototype`);
      },
    },
  ];

  return (
    <div className="p-8 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold mb-0">Testers</h1>
        <Popover open={inviteOpen} onOpenChange={setInviteOpen}>
          <PopoverTrigger asChild>
            <Button className="rounded-lg">
              <Plus className="w-4 h-4 mr-2" />
              Invite
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-64 p-4">
            <div className="flex flex-col gap-3">
              <button
                className="w-full text-left px-3 py-2 rounded hover:bg-gray-100 font-medium"
                onClick={() => {
                  setInviteOpen(false);
                  // Here you would open a manual create modal
                }}
              >
                Manually create
              </button>
              <button
                className="w-full text-left px-3 py-2 rounded hover:bg-gray-100 font-medium"
                onClick={() => {
                  setInviteOpen(false);
                  // Here you would open an import CSV modal
                }}
              >
                Import CSV
              </button>
            </div>
          </PopoverContent>
        </Popover>
      </div>
      <TableFiltersBar
        filters={filters}
        setFilters={setFilters}
        filterableColumns={[
          { key: "lifecycle", label: "Lifecycle", type: "enum", options: LIFECYCLES as unknown as string[] },
          { key: "language", label: "Language", type: "enum", options: LANGUAGES },
          { key: "country", label: "Country", type: "enum", options: COUNTRIES },
          { key: "accountName", label: "Account Name", type: "string" },
          { key: "accountId", label: "Account ID", type: "string" },
          { key: "prototypes", label: "Prototype", type: "enum", options: PROTOTYPES.map(p => p.title) },
          { key: "status", label: "Status", type: "status", options: ['invited', 'clicked', 'completed'] },
          { key: "lastTestCompleted", label: "Date Last Test Completed", type: "date" },
        ]}
        showSaveCohort={true}
        showSaveFilters={true}
      />
      <SharedTable
        data={TESTERS}
        columns={columns}
        selectActions={selectActions}
      />
    </div>
  );
}