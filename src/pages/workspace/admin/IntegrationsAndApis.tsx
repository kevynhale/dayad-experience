import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { SharedTable } from '@/components/workspace/SharedTable';
import { WORKSPACE_INTEGRATIONS, WORKSPACE_APIS, Integration, WorkspaceApi } from '@/data/workspaceIntegrationsModel';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';

const IntegrationCard = (item: Integration | WorkspaceApi) => {
  const status = item.status;
  const badgeVariant = status === 'Active' ? 'default' : status === 'Inactive' ? 'secondary' : 'outline';
  const badgeClass = status === 'Active' ? 'bg-green-100 text-green-800' : status === 'Inactive' ? 'bg-gray-100 text-gray-800' : 'border-yellow-500 text-yellow-600';

  // Removed the outermost container (no border/rounded-lg wrapper)
  return (
    <>
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center">{item.logo}</div>
        <div className="flex-1">
          <h3 className="font-semibold">{item.name}</h3>
          <Badge variant={badgeVariant} className={`mt-1 ${badgeClass}`}>{status}</Badge>
        </div>
      </div>
      <p className="text-sm text-gray-600 mt-3 flex-1">{item.description}</p>
      <div className="mt-4 flex justify-end">
        <Button variant="outline" size="sm">Configure</Button>
      </div>
    </>
  );
};

export default function IntegrationsAndApis() {
  const [activeTab, setActiveTab] = useState<'integrations' | 'apis'>('integrations');
  const navigate = useNavigate();

  const data = activeTab === 'integrations' ? WORKSPACE_INTEGRATIONS : WORKSPACE_APIS;
  const columns = [
    { accessorKey: 'name', header: 'Name' },
    { accessorKey: 'status', header: 'Status' },
    { accessorKey: 'description', header: 'Description' },
  ];

  return (
    <div className="p-8 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Integrations & APIs</h1>
      </div>
      <div className="flex items-center gap-2 mb-4">
        <Button
          variant={activeTab === 'integrations' ? 'secondary' : 'ghost'}
          onClick={() => setActiveTab('integrations')}
        >
          Integrations
        </Button>
        <Button
          variant={activeTab === 'apis' ? 'secondary' : 'ghost'}
          onClick={() => setActiveTab('apis')}
        >
          Workspace APIs
        </Button>
      </div>
      <div className="flex-1 overflow-hidden">
        <SharedTable
          data={data}
          columns={columns}
          onRowClick={row => {
            if (activeTab === 'integrations') {
              navigate(`/goto-workspace/admin/integrations/${row.id}`);
            } else {
              navigate(`/goto-workspace/admin/apis/${row.id}`);
            }
          }}
          renderCard={IntegrationCard}
        />
      </div>
    </div>
  );
}