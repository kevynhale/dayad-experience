import React, { useState } from 'react';
import { SharedTable, ColumnDef } from '@/components/workspace/SharedTable';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

// Mock data for cohorts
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

const columns: ColumnDef<typeof COHORTS[0]>[] = [
  {
    accessorKey: 'name',
    header: 'Cohort Name',
    cell: row => (
      <Link to="#" className="text-blue-600 hover:underline font-medium">{row.name}</Link>
    ),
  },
  {
    accessorKey: 'type',
    header: 'Cohort Type',
    cell: row => (
      <Badge variant={row.type === 'Static' ? 'default' : 'secondary'} className={row.type === 'Static' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-700'}>
        {row.type}
      </Badge>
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

export default function TesterCohorts() {
  const [cohortType, setCohortType] = useState<'Static' | 'Dynamic'>('Static');

  // Filter cohorts by type
  const filteredCohorts = COHORTS.filter(c => c.type === cohortType);

  return (
    <div className="p-8 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold mb-0">Tester Cohorts</h1>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Create group
        </Button>
      </div>
      <div className="flex items-center gap-4 mb-4">
        <span className="font-medium text-base">Cohort Type:</span>
        <div className="flex items-center gap-2">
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
      </div>
      <div className="flex-1 overflow-hidden">
        <SharedTable
          data={filteredCohorts}
          columns={columns}
        />
      </div>
    </div>
  );
}