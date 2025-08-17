import React from 'react';
import { useNavigate } from 'react-router-dom';
import { usePrototypes } from '@/context/PrototypeContext';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus } from 'lucide-react';

export default function PrototypeReplay() {
  const navigate = useNavigate();
  const { prototypes, activeFeatureFlag, setActiveFeatureFlag } = usePrototypes();

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Prototypes & Replays</h1>
        <Button onClick={() => navigate('/goto-workspace/create-prototype')}>
          <Plus className="w-4 h-4 mr-2" />
          Create Prototype
        </Button>
      </div>
      <p className="text-gray-600 mb-6">Create and test interactive prototypes. Activate a feature flag to see your prototype live in the application, then record and replay user sessions to gather feedback.</p>
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[300px]">Prototype</TableHead>
              <TableHead>Feature Flag</TableHead>
              <TableHead className="text-right w-[120px]">Activate</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {prototypes.length === 0 ? (
              <TableRow>
                <TableCell colSpan={3} className="h-24 text-center">
                  No prototypes created yet.
                </TableCell>
              </TableRow>
            ) : (
              prototypes.map((proto) => (
                <TableRow key={proto.id}>
                  <TableCell className="font-medium">{proto.title}</TableCell>
                  <TableCell>
                    <code className="bg-gray-100 px-2 py-1 rounded-md text-sm">{proto.featureFlag}</code>
                  </TableCell>
                  <TableCell className="text-right">
                    <Switch
                      checked={activeFeatureFlag === proto.featureFlag}
                      onCheckedChange={(checked) => {
                        setActiveFeatureFlag(checked ? proto.featureFlag : null);
                      }}
                    />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}