import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { WORKSPACE_APIS } from "@/data/workspaceIntegrationsModel";
import { Button } from "@/components/ui/button";
import { IntegrationConfigForm } from "@/components/workspace/IntegrationConfigForm";

export default function ApiDetail() {
  const { apiId } = useParams<{ apiId: string }>();
  const navigate = useNavigate();
  const api = WORKSPACE_APIS.find(a => a.id === apiId);

  if (!api) {
    return (
      <div className="p-8">
        <div className="text-lg text-gray-500">API not found.</div>
        <Button className="mt-4" onClick={() => navigate('/goto-workspace/admin/integrations')}>
          Back to Integrations & APIs
        </Button>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-14 h-14 flex items-center justify-center rounded-lg bg-gray-100">
          {api.logo}
        </div>
        <div>
          <h1 className="text-2xl font-bold">{api.name}</h1>
          <div className="text-sm text-gray-500">{api.status}</div>
        </div>
      </div>
      <div className="mb-8">
        <div className="text-base text-gray-700">{api.description}</div>
      </div>
      <div className="mb-8">
        <h2 className="text-lg font-semibold mb-2">Configuration</h2>
        {api.configurationSchema ? (
          <IntegrationConfigForm schema={api.configurationSchema} />
        ) : (
          <div className="text-gray-500">No configuration required for this API.</div>
        )}
      </div>
      <Button variant="outline" onClick={() => navigate('/goto-workspace/admin/integrations')}>
        Back to Integrations & APIs
      </Button>
    </div>
  );
}