import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { SharedTable } from '@/components/workspace/SharedTable';
import { WORKSPACE_INTEGRATIONS, WORKSPACE_APIS, Integration, WorkspaceApi } from '@/data/workspaceIntegrationsModel';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { createIntegrationConnection, getAllIntegrationConnections } from '@/lib/integrationApi';

// Import the OpenAPI spec for Users API from ApiDetail
import ApiDetail from './ApiDetail';

// Helper to check mock state for an API
function isMockEnabled(apiKey: string) {
  try {
    const config = JSON.parse(localStorage.getItem("workspaceApiMockConfig") || "{}");
    return config[apiKey] !== undefined ? !!config[apiKey] : true;
  } catch {
    return true;
  }
}

// Get the OpenAPI spec for the Users API
const usersOpenApiSpec = ApiDetail && (ApiDetail as any).usersOpenApiSpec
  ? (ApiDetail as any).usersOpenApiSpec
  : {
      // fallback: define the spec here if not exported
      openapi: "3.0.0",
      info: { title: "Workspace Users API", version: "1.0.0" },
      paths: {
        "/": { get: {} },
        "/{userId}": { patch: {}, delete: {} },
        "/bulk": { patch: {} },
      },
    };

// Helper to get number of supported APIs (endpoints) for Users API card
function getUsersApiCount() {
  return usersOpenApiSpec && usersOpenApiSpec.paths
    ? Object.keys(usersOpenApiSpec.paths).length
    : 1;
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

  // Show static number of supported APIs for Users API card
  let apiCountDisplay = null;
  if (isApi && item.id === "api-users") {
    const count = getUsersApiCount();
    apiCountDisplay = (
      <span className="ml-2 text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-semibold">
        {count} API{count > 1 ? "s" : ""}
      </span>
    );
  }

  // For integrations, show connection state and connect button
  let connectionDisplay = null;
  if (!isApi && connectionState) {
    connectionDisplay = connectionState.connected ? (
      <Badge className="ml-2 bg-green-100 text-green-800">Connected</Badge>
    ) : (
      <Button size="sm" className="ml-2" onClick={onConnect}>Connect</Button>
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
            {connectionDisplay}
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
  const [integrationConnections, setIntegrationConnections] = useState<{ [integrationId: string]: { connected: boolean } }>({});
  const [connectingId, setConnectingId] = useState<string | null>(null);
  const navigate = useNavigate();

  // Load connection state for all integrations
  useEffect(() => {
    if (activeTab === 'integrations' || activeTab === 'apis') {
      getAllIntegrationConnections().then(setIntegrationConnections);
    }
  }, [activeTab, connectingId]);

  // For APIs tab, combine APIs and integrations
  const apisAndIntegrations = [...WORKSPACE_APIS, ...WORKSPACE_INTEGRATIONS];

  const data = activeTab === 'integrations' ? WORKSPACE_INTEGRATIONS : apisAndIntegrations;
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
              // For APIs tab, route to API or integration detail
              if (WORKSPACE_APIS.find(a => a.id === row.id)) {
                navigate(`/goto-workspace/admin/apis/${row.id}`);
              } else {
                navigate(`/goto-workspace/admin/integrations/${row.id}`);
              }
            }
          }}
          renderCard={(item: any) =>
            (activeTab === 'integrations' || WORKSPACE_INTEGRATIONS.find(i => i.id === item.id))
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