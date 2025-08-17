import React from 'react';
import { useNavigate } from 'react-router-dom';
import { usePrototypes } from '@/context/PrototypeContext';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { SharedTable, ColumnDef } from '@/components/workspace/SharedTable';
import { Plus } from 'lucide-react';

export default function PrototypeReplay() {
  const navigate = useNavigate();
  const { prototypes, activeFeatureFlag, setActiveFeatureFlag } = usePrototypes();

  const columns: ColumnDef<typeof prototypes[0]>[] = [
    {
      accessorKey: 'title',
      header: 'Prototype',
      cell: row => <span className="font-medium">{row.title}</span>,
    },
    {
      accessorKey: 'featureFlag',
      header: 'Feature Flag',
      cell: row => (
        <code className="bg-gray-100 px-2 py-1 rounded-md text-sm">{row.featureFlag}</code>
      ),
    },
    {
      accessorKey: 'activate',
      header: 'Activate',
      cell: row => (
        <Switch
          checked={activeFeatureFlag === row.featureFlag}
          onCheckedChange={(checked) => {
            setActiveFeatureFlag(checked ? row.featureFlag : null);
          }}
        />
      ),
    },
  ];

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Prototypes</h1>
        <Button onClick={() => navigate('/goto-workspace/create-prototype')}>
          <Plus className="w-4 h-4 mr-2" />
          Create Prototype
        </Button>
      </div>
      <SharedTable
        data={prototypes}
        columns={columns}
      />
    </div>
  );
}