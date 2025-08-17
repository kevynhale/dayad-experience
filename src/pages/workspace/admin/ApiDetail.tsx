import React, { useState, useMemo } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { WORKSPACE_APIS } from "@/data/workspaceIntegrationsModel";
import { Button } from "@/components/ui/button";
import { IntegrationConfigForm } from "@/components/workspace/IntegrationConfigForm";
import { SaveChangesFooter } from "@/components/workspace/SaveChangesFooter";
import { ChevronRight } from "lucide-react";

export default function ApiDetail() {
  const { apiId } = useParams<{ apiId: string }>();
  const navigate = useNavigate();
  const api = WORKSPACE_APIS.find(a => a.id === apiId);

  // State for config values and dirty check
  const [config, setConfig] = useState<Record<string, any>>({});
  const [savedConfig, setSavedConfig] = useState<Record<string, any>>({});
  const isDirty = useMemo(() => JSON.stringify(config) !== JSON.stringify(savedConfig), [config, savedConfig]);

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

  // Save/discard handlers
  const handleSave = () => {
    setSavedConfig(config);
  };
  const handleDiscard = () => {
    setConfig(savedConfig);
  };

  // Responsive two-column form layout
  function renderConfigForm() {
    if (!api.configurationSchema) {
      return <div className="text-gray-500">No configuration required for this API.</div>;
    }
    return (
      <IntegrationConfigForm
        schema={api.configurationSchema}
        initialValues={config}
        onSave={values => setConfig(values)}
      />
    );
  }

  return (
    <div className="relative flex flex-col h-full bg-white">
      {/* Breadcrumbs */}
      <div className="flex items-center text-sm text-gray-500 px-8 pt-8 pb-2 gap-2">
        <Link to="/goto-workspace/admin/integrations" className="hover:underline">Integrations & APIs</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-black">{api.name}</span>
      </div>
      {/* Top section */}
      <div className="flex items-center gap-4 px-8 pt-2 pb-8">
        <div className="w-16 h-16 flex items-center justify-center rounded-lg bg-gray-100">
          {api.logo}
        </div>
        <div>
          <h1 className="text-3xl font-bold">{api.name}</h1>
          <div className="text-base text-gray-500">{api.status}</div>
        </div>
      </div>
      {/* Config box */}
      <div className="flex-1 flex flex-col px-8 pb-32">
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 w-full">
          <h2 className="text-xl font-semibold mb-4">Configuration</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            {api.configurationSchema ? (
              api.configurationSchema.map(field => (
                <div key={field.key}>
                  <IntegrationConfigForm
                    schema={[field]}
                    initialValues={config}
                    onSave={values => setConfig(prev => ({ ...prev, ...values }))}
                  />
                </div>
              ))
            ) : (
              <div className="col-span-2 text-gray-500">No configuration required for this API.</div>
            )}
          </div>
        </div>
      </div>
      {/* Sticky SaveChangesFooter */}
      {isDirty && (
        <SaveChangesFooter
          onSave={handleSave}
          onDiscard={handleDiscard}
        />
      )}
    </div>
  );
}