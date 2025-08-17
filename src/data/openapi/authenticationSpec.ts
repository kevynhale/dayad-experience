export const authenticationSpec = {
  openapi: "3.0.0",
  info: {
    title: "Authentication API",
    version: "1.0.0",
    description: "Authentication and authorization for your workspace APIs.",
  },
  servers: [
    { url: "/api/workspace/authentication", description: "Authentication API" }
  ],
  tags: [
    { name: "Authentication", description: "Authentication and authorization" }
  ],
  paths: {
    "/": {
      get: {
        tags: ["Authentication"],
        summary: "Get authentication config",
        description: "Get authentication and authorization configuration.",
        responses: {
          "200": {
            description: "Authentication config",
            content: {
              "application/json": {
                schema: { type: "object" }
              }
            }
          }
        }
      }
    }
  }
};