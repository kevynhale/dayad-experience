import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { SharedTable } from '@/components/workspace/SharedTable';
import { WORKSPACE_INTEGRATIONS, WORKSPACE_APIS, Integration, WorkspaceApi } from '@/data/workspaceIntegrationsModel';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { createIntegrationConnection, getAllIntegrationConnections } from '@/lib/integrationApi';

// Helper to check mock state for an API
function isMockEnabled(apiKey: string) {
  try {
    const config = JSON.parse(localStorage.getItem("workspaceApiMockConfig") || "{}");
    return config[apiKey] !== undefined ? !!config[apiKey] : true;
  } catch {
    return true;
  }
}

const IntegrationCard = (item: Integration | WorkspaceApi, connectionState?: { connected: boolean }, onConnect?: () => void) => {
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

  return (
    <>
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center">{item.logo}</div>
        <div className="flex-1">
          <h3 className="font-semibold flex items-center gap-2">
            {item.name}
            {badge}
          </h3>
        </div>
      </div>
      <p className="text-sm text-gray-600 mt-3 flex-1">{item.description}</p>
    </>
  );
};

export default function IntegrationsAndApis() {
  const [activeTab, setActiveTab] = useState<'integrations' | 'apis'>('integrations');
  const [integrationConnections, setIntegrationConnections] = useState<{ [integrationId: string]: { connected: boolean } }>({});
  const [connectingId, setConnectingId] = useState<string | null>(null);
  const navigate = useNavigate();

  // Load connection state for all integrations
  useEffect(() => {
    if (activeTab === 'integrations') {
      getAllIntegrationConnections().then(setIntegrationConnections);
    }
  }, [activeTab, connectingId]);

  const data = activeTab === 'integrations' ? WORKSPACE_INTEGRATIONS : WORKSPACE_APIS;
  const columns = [
    { accessorKey: 'name', header: 'Name' },
    { accessorKey: 'status', header: 'Status' },
    { accessorKey: 'description', header: 'Description' },
  ];

  // Show mock badge if mock is enabled for integrations API
  const isIntegrationsMock = isMockEnabled("api-integrations");

  return (
    <div className="p-8 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-bold">Integrations & APIs</h1>
          {isIntegrationsMock && (
            <span className="ml-2 px-3 py-1 rounded-full bg-yellow-100 text-yellow-800 text-xs font-semibold">Mock</span>
          )}
        </div>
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
          renderCard={(item: any) =>
            activeTab === 'integrations'
              ? IntegrationCard(
                  item,
                  integrationConnections[item.id],
                  () => {
                    setConnectingId(item.id);
                    createIntegrationConnection(item.id).then(() => setConnectingId(null));
                  }
                )
              : IntegrationCard(item)
          }
        />
      </div>
    </div>
  );
}