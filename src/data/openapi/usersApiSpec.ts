export const usersApiSpec = {
  openapi: "3.0.0",
  info: {
    title: "Workspace Users API",
    version: "1.0.0",
    description: "API for managing workspace users.",
  },
  servers: [
    { url: "/api/workspace/users", description: "Workspace Users API" }
  ],
  tags: [
    { name: "Users", description: "Workspace user management" }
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