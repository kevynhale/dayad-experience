import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { WORKSPACE_APIS } from "@/data/workspaceIntegrationsModel";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import SwaggerUI from "swagger-ui-react";
import "swagger-ui-react/swagger-ui.css";

// Helper to check mock state for an API
function isMockEnabled(apiKey: string) {
  try {
    const config = JSON.parse(localStorage.getItem("workspaceApiMockConfig") || "{}");
    return config[apiKey] !== undefined ? !!config[apiKey] : true;
  } catch {
    return true;
  }
}

// --- OpenAPI spec for Users API and Integrations API ---
export const usersOpenApiSpec = {
  openapi: "3.0.0",
  info: {
    title: "Workspace Users & Integrations API",
    version: "1.1.0",
    description: "API for managing workspace users and integration connections, supporting mock and real data modes.",
  },
  servers: [
    { url: "/api/workspace/users", description: "Workspace Users API" },
    { url: "/api/workspace/integrations", description: "Workspace Integrations API" }
  ],
  tags: [
    { name: "Users", description: "Workspace user management" },
    { name: "Integrations", description: "Integration connection management" }
  ],
  paths: {
    "/": {
      get: {
        tags: ["Users"],
        summary: "List users",
        description: "Get a paginated list of users. Supports search, sort, and filter.",
        parameters: [
          { name: "search", in: "query", schema: { type: "string" }, description: "Search query" },
          { name: "sortBy", in: "query", schema: { type: "string", enum: ["firstName", "lastName", "email", "role", "status"] }, description: "Sort field" },
          { name: "sortDir", in: "query", schema: { type: "string", enum: ["asc", "desc"] }, description: "Sort direction" },
          { name: "filter[role]", in: "query", schema: { type: "string" }, description: "Filter by role" },
          { name: "filter[status]", in: "query", schema: { type: "string" }, description: "Filter by status" },
          { name: "page", in: "query", schema: { type: "integer", default: 1 }, description: "Page number" },
          { name: "pageSize", in: "query", schema: { type: "integer", default: 25 }, description: "Page size" },
        ],
        responses: {
          "200": {
            description: "A paginated list of users",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    users: {
                      type: "array",
                      items: { $ref: "#/components/schemas/User" }
                    },
                    total: { type: "integer" }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/{userId}": {
      patch: {
        tags: ["Users"],
        summary: "Edit a user",
        description: "Edit a single user by ID.",
        parameters: [
          { name: "userId", in: "path", required: true, schema: { type: "string" } }
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/UserUpdate" }
            }
          }
        },
        responses: {
          "200": {
            description: "User updated",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/User" }
              }
            }
          }
        }
      },
      delete: {
        tags: ["Users"],
        summary: "Delete a user",
        description: "Delete a user by ID.",
        parameters: [
          { name: "userId", in: "path", required: true, schema: { type: "string" } }
        ],
        responses: {
          "204": { description: "User deleted" }
        }
      }
    },
    "/bulk": {
      patch: {
        tags: ["Users"],
        summary: "Bulk edit users",
        description: "Bulk edit users by IDs.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  userIds: { type: "array", items: { type: "string" } },
                  updates: { $ref: "#/components/schemas/UserUpdate" }
                }
              }
            }
          }
        },
        responses: {
          "200": {
            description: "Users updated",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/User" }
                }
              }
            }
          }
        }
      }
    },
    // --- Integrations API ---
    "/integrations/connections": {
      get: {
        tags: ["Integrations"],
        summary: "Get all integration connection states",
        description: "Returns the connection state (connected/disconnected) for all integrations.",
        responses: {
          "200": {
            description: "Connection states for all integrations",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  additionalProperties: {
                    type: "object",
                    properties: {
                      connected: { type: "boolean" }
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/integrations/connections/{integrationId}": {
      post: {
        tags: ["Integrations"],
        summary: "Create or update an integration connection",
        description: "Creates or updates a connection for the specified integration. If mock mode is enabled, always succeeds.",
        parameters: [
          { name: "integrationId", in: "path", required: true, schema: { type: "string" } }
        ],
        responses: {
          "200": {
            description: "Connection created/updated",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: { type: "boolean" }
                  }
                }
              }
            }
          }
        }
      }
    }
  },
  components: {
    schemas: {
      User: {
        type: "object",
        properties: {
          id: { type: "string" },
          firstName: { type: "string" },
          lastName: { type: "string" },
          email: { type: "string" },
          role: { type: "string" },
          status: { type: "string" },
          avatar: { type: "string" }
        }
      },
      UserUpdate: {
        type: "object",
        properties: {
          firstName: { type: "string" },
          lastName: { type: "string" },
          email: { type: "string" },
          role: { type: "string" },
          status: { type: "string" }
        }
      }
    }
  }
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

  // Show OpenAPI spec for users and integrations API
  const showOpenApi = api.id === "api-users" || api.id === "api-integrations";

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
        {showOpenApi ? (
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 w-full">
            <h2 className="text-xl font-semibold mb-4">OpenAPI Specification</h2>
            <SwaggerUI spec={usersOpenApiSpec} />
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