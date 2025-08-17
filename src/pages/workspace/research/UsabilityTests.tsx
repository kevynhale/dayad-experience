import React from 'react';
import { SharedTable, ColumnDef } from '@/components/workspace/SharedTable';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

// --- Demo/mock data ---
const USERS = [
  { id: 'u1', name: 'Alice Smith', avatar: '', email: 'alice@example.com' },
  { id: 'u2', name: 'Bob Lee', avatar: '', email: 'bob@example.com' },
  { id: 'u3', name: 'Carol Jones', avatar: '', email: 'carol@example.com' },
];
const PROTOTYPES = [
  { id: 'p1', title: 'Onboarding Flow' },
  { id: 'p2', title: 'Billing Redesign' },
  { id: 'p3', title: 'Mobile Nav' },
];
const USABILITY_TESTS = [
  {
    id: 't1',
    name: 'Onboarding Test',
    owner: USERS[0],
    prototypes: [PROTOTYPES[0], PROTOTYPES[2]],
    dateScheduled: new Date(Date.now() + 86400000 * 2),
    testersInvited: 5,
    testsCompleted: 3,
  },
  {
    id: 't2',
    name: 'Billing Experience',
    owner: USERS[1],
    prototypes: [PROTOTYPES[1]],
    dateScheduled: new Date(Date.now() + 86400000 * 5),
    testersInvited: 8,
    testsCompleted: 2,
  },
];

const columns: ColumnDef<typeof USABILITY_TESTS[0]>[] = [
  {
    accessorKey: 'name',
    header: 'Name',
    cell: row => <span className="font-medium">{row.name}</span>,
  },
  {
    accessorKey: 'owner',
    header: 'Owner',
    cell: row => (
<dyad-write path="src/pages/workspace/research/UsabilityTests.tsx" description="Make plus button have 8px border radius.">
import React from 'react';
import { SharedTable, ColumnDef } from '@/components/workspace/SharedTable';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

// --- Demo/mock data ---
const USERS = [
  { id: 'u1', name: 'Alice Smith', avatar: '', email: 'alice@example.com' },
  { id: 'u2', name: 'Bob Lee', avatar: '', email: 'bob@example.com' },
  { id: 'u3', name: 'Carol Jones', avatar: '', email: 'carol@example.com' },
];
const PROTOTYPES = [
  { id: 'p1', title: 'Onboarding Flow' },
  { id: 'p2', title: 'Billing Redesign' },
  { id: 'p3', title: 'Mobile Nav' },
];
const USABILITY_TESTS = [
  {
    id: 't1',
    name: 'Onboarding Test',
    owner: USERS[0],
    prototypes: [PROTOTYPES[0], PROTOTYPES[2]],
    dateScheduled: new Date(Date.now() + 86400000 * 2),
    testersInvited: 5,
    testsCompleted: 3,
  },
  {
    id: 't2',
    name: 'Billing Experience',
    owner: USERS[1],
    prototypes: [PROTOTYPES[1]],
    dateScheduled: new Date(Date.now() + 86400000 * 5),
    testersInvited: 8,
    testsCompleted: 2,
  },
];

const columns: ColumnDef<typeof USABILITY_TESTS[0]>[] = [
  {
    accessorKey: 'name',
    header: 'Name',
    cell: row => <span className="font-medium">{row.name}</span>,
  },
  {
    accessorKey: 'owner',
    header: 'Owner',
    cell: row => (
      <span className="flex items-center gap-2">
        <Avatar className="w-7 h-7">
          <AvatarImage src={row.owner.avatar} />
          <AvatarFallback>{row.owner.name.split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase()}</AvatarFallback>
        </Avatar>
        {row.owner.name}
      </span>
    ),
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
    accessorKey: 'dateScheduled',
    header: 'Date Scheduled',
    cell: row => row.dateScheduled.toLocaleDateString(),
  },
  {
    accessorKey: 'testersInvited',
    header: 'Testers Invited',
    cell: row => row.testersInvited,
  },
  {
    accessorKey: 'testsCompleted',
    header: 'Tests Completed',
    cell: row => row.testsCompleted,
  },
];

export default function UsabilityTests() {
  return (
    <div className="p-8 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold mb-0">Usability Tests</h1>
        <Button className="rounded-lg">
          <Plus className="w-4 h-4 mr-2" />
          Create
        </Button>
      </div>
      <SharedTable
        data={USABILITY_TESTS}
        columns={columns}
      />
    </div>
  );
}