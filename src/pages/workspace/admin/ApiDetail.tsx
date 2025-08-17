import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { WORKSPACE_APIS } from "@/data/workspaceIntegrationsModel";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import SwaggerUI from "swagger-ui-react";
import "swagger-ui-react/swagger-ui.css";

// Import OpenAPI specs
import { usersApiSpec } from "@/data/openapi/usersApiSpec";
import { integrationsApiSpec } from "@/data/openapi/integrationsApiSpec";
import { apiConfigsSpec } from "@/data/openapi/apiConfigsSpec";
import { authenticationSpec } from "@/data/openapi/authenticationSpec";

// Helper to check mock state for an API
function isMockEnabled(apiKey: string) {
  try {
    const config = JSON.parse(localStorage.getItem("workspaceApiMockConfig") || "{}");
    return config[apiKey] !== undefined ? !!config[apiKey] : true;
  } catch {
    return true;
  }
}

// Map API id to OpenAPI spec
const API_SPEC_MAP: Record<string, any> = {
  "api-users": usersApiSpec,
  "api-integrations": integrationsApiSpec,
  "api-configs": apiConfigsSpec,
  "api-authentication": authenticationSpec,
};

export default function ApiDetail() {
  const { apiId } = useParams<{ apiId: string }>();
  const navigate = useNavigate();
  const api = WORKSPACE_APIS.find(a => a.id === apiId);

  // Show mock/active badge
  const mock = api ? isMockEnabled(api.id) : false;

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

  // Only show the relevant OpenAPI spec for this API
  const openApiSpec = API_SPEC_MAP[api.id];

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
          <h1 className="text-3xl font-bold flex items-center gap-3">
            {api.name}
            {mock && (
              <span className="ml-2 px-3 py-1 rounded-full bg-yellow-100 text-yellow-800 text-xs font-semibold">Mock</span>
            )}
          </h1>
          <div className="text-base text-gray-500">{mock ? (
            <span className="inline-block bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-semibold">Mock</span>
          ) : (
            <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">Active</span>
          )}</div>
        </div>
        <div className="flex-1" />
      </div>
      {/* OpenAPI spec or message */}
      <div className="flex-1 flex flex-col px-8 pb-8">
        {openApiSpec ? (
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 w-full">
            <h2 className="text-xl font-semibold mb-4">OpenAPI Specification</h2>
            <SwaggerUI spec={openApiSpec} />
          </div>
        ) : (
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 w-full flex items-center justify-center text-gray-500 text-lg">
            No API documentation available.
          </div>
        )}
      </div>
    </div>
  );
}