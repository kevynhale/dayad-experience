export const integrationsApiSpec = {
  openapi: "3.0.0",
  info: {
    title: "Workspace Integrations API",
    version: "1.0.0",
    description: "API for managing integration connections.",
  },
  servers: [
    { url: "/api/workspace/integrations", description: "Workspace Integrations API" }
  ],
  tags: [
    { name: "Integrations", description: "Integration connection management" }
  ],
  paths: {
    "/connections": {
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
    "/connections/{integrationId}": {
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
  }
};