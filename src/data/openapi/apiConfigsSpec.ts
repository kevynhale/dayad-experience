export const apiConfigsSpec = {
  openapi: "3.0.0",
  info: {
    title: "API Configs",
    version: "1.0.0",
    description: "Manage and retrieve API configuration settings.",
  },
  servers: [
    { url: "/api/workspace/api-configs", description: "API Configs" }
  ],
  tags: [
    { name: "API Configs", description: "API configuration management" }
  ],
  paths: {
    "/": {
      get: {
        tags: ["API Configs"],
        summary: "List API configs",
        description: "Get a list of API configuration settings.",
        responses: {
          "200": {
            description: "A list of API configs",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { type: "object" }
                }
              }
            }
          }
        }
      }
    }
  }
};