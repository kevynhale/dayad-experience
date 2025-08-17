import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { SharedTable } from '@/components/workspace/SharedTable';
import { WORKSPACE_INTEGRATIONS, WORKSPACE_APIS, Integration, WorkspaceApi } from '@/data/workspaceIntegrationsModel';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';

// Helper to check mock state for an API
function isMockEnabled(apiKey: string) {
  try {
    const config = JSON.parse(localStorage.getItem("workspaceApiMockConfig") || "{}");
    return config[apiKey] !== undefined ? !!config[apiKey] : true;
  } catch {
    return true;
  }
}

// Helper to get number of supported APIs (endpoints)
function getApiCount(api: WorkspaceApi): number | null {
  // If the API has an OpenAPI spec, count the number of paths
  if (api && (api as any).openApiSpec && (api as any).openApiSpec.paths) {
    return Object.keys((api as any).openApiSpec.paths).length;
  }
  // If configurationSchema is present, just return 1 as a fallback
  if (api && api.configurationSchema) {
    return 1;
  }
  return null;
}

const IntegrationCard = (item: Integration | WorkspaceApi) => {
  // For APIs, show Mock/Active badge and API count
  const isApi = "configurationSchema" in item && item.id.startsWith("api-");
  let badge = null;
  if (isApi) {
    const mock = isMockEnabled(item.id);
    badge = (
      <Badge
        variant={mock ? "secondary" : "default"}
        className={mock ? "bg-yellow-100 text-yellow-800" : "bg-green-100 text-green-800"}
      >
        {mock ? "Mock" : "Active"}
      </Badge>
    );
  } else {
    // Integrations: use status
    badge = (
      <Badge
        variant={item.status === 'Active' ? 'default' : 'secondary'}
        className={item.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}
      >
        {item.status}
      </Badge>
    );
  }

  // Show number of supported APIs for API cards
  let apiCountDisplay = null;
  if (isApi) {
    // Try to get a count from openApiSpec, else fallback to 1
    let count = 1;
    if ((item as any).openApiSpec && (item as any).openApiSpec.paths) {
      count = Object.keys((item as any).openApiSpec.paths).length;
    }
    apiCountDisplay = (
      <span className="ml-2 text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-semibold">
        {count} API{count > 1 ? "s" : ""}
      </span>
    );
  }

  return (
    <>
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center">{item.logo}</div>
        <div className="flex-1">
          <h3 className="font-semibold flex items-center">
            {item.name}
            {apiCountDisplay}
          </h3>
          {badge}
        </div>
      </div>
      <p className="text-sm text-gray-600 mt-3 flex-1">{item.description}</p>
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