import { WORKSPACE_USERS, WorkspaceUser } from "@/data/workspaceUsersModel";
import { useLoading } from "@/context/LoadingContext";

// Helper: get mock config from localStorage (or default to true)
function isMockEnabled(apiKey: string = "api-users") {
  try {
    const config = JSON.parse(localStorage.getItem("workspaceApiMockConfig") || "{}");
    // If not set, default to true (mock enabled)
    return config[apiKey] !== undefined ? !!config[apiKey] : true;
  } catch {
    return true;
  }
}

// Helper: simulate network delay
function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// --- In-memory mock data store for users (so edits persist in session) ---
let mockUsers: WorkspaceUser[] = [...WORKSPACE_USERS];

// --- API: Get users with sort, filter, search, pagination ---
export type GetUsersParams = {
  search?: string;
  sortBy?: keyof WorkspaceUser;
  sortDir?: "asc" | "desc";
  filter?: Partial<Record<keyof WorkspaceUser, string | string[]>>;
  page?: number;
  pageSize?: number;
};

export type GetUsersResult = {
  users: WorkspaceUser[];
  total: number;
};

// Global loading helpers
function withLoading<T>(fn: () => Promise<T>): Promise<T> {
  const loadingCtx = (window as any).__dyadLoadingContext;
  if (loadingCtx && loadingCtx.startLoading && loadingCtx.stopLoading) {
    loadingCtx.startLoading();
    return fn()
      .then((res) => {
        loadingCtx.stopLoading();
        return res;
      })
      .catch((err) => {
        loadingCtx.stopLoading();
        throw err;
      });
  }
  return fn();
}

export async function getWorkspaceUsers(params: GetUsersParams = {}): Promise<GetUsersResult> {
  return withLoading(async () => {
    const useMock = isMockEnabled("api-users");
    if (useMock) {
      await delay(600 + Math.random() * 400);

      let users = [...mockUsers];

      // Filter
      if (params.filter) {
        Object.entries(params.filter).forEach(([key, value]) => {
          if (value) {
            users = users.filter((u) => {
              const v = u[key as keyof WorkspaceUser];
              if (Array.isArray(value)) {
                return value.includes(String(v));
              }
              return String(v) === String(value);
            });
          }
        });
      }

      // Search
      if (params.search) {
        const q = params.search.toLowerCase();
        users = users.filter(
          (u) =>
            u.firstName.toLowerCase().includes(q) ||
            u.lastName.toLowerCase().includes(q) ||
            u.email.toLowerCase().includes(q) ||
            u.role.toLowerCase().includes(q) ||
            u.status.toLowerCase().includes(q)
        );
      }

      // Sort
      if (params.sortBy) {
        users.sort((a, b) => {
          const aVal = a[params.sortBy!];
          const bVal = b[params.sortBy!];
          if (aVal === bVal) return 0;
          if (params.sortDir === "desc") {
            return String(bVal).localeCompare(String(aVal));
          }
          return String(aVal).localeCompare(String(bVal));
        });
      }

      // Pagination
      const total = users.length;
      const page = params.page || 1;
      const pageSize = params.pageSize || 25;
      const paged = users.slice((page - 1) * pageSize, page * pageSize);

      return { users: paged, total };
    } else {
      // Real API call (stub)
      // return fetch("/api/workspace/users?...").then(r => r.json());
      throw new Error("Real API not implemented");
    }
  });
}

// --- API: Edit a single user ---
export async function editWorkspaceUser(userId: string, updates: Partial<WorkspaceUser>): Promise<WorkspaceUser> {
  return withLoading(async () => {
    const useMock = isMockEnabled("api-users");
    if (useMock) {
      await delay(500 + Math.random() * 300);
      const idx = mockUsers.findIndex(u => u.id === userId);
      if (idx === -1) throw new Error("User not found");
      mockUsers[idx] = { ...mockUsers[idx], ...updates };
      return mockUsers[idx];
    } else {
      // Real API call (stub)
      throw new Error("Real API not implemented");
    }
  });
}

// --- API: Bulk edit users ---
export async function bulkEditWorkspaceUsers(userIds: string[], updates: Partial<WorkspaceUser>): Promise<WorkspaceUser[]> {
  return withLoading(async () => {
    const useMock = isMockEnabled("api-users");
    if (useMock) {
      await delay(700 + Math.random() * 400);
      mockUsers = mockUsers.map(u => userIds.includes(u.id) ? { ...u, ...updates } : u);
      return mockUsers.filter(u => userIds.includes(u.id));
    } else {
      throw new Error("Real API not implemented");
    }
  });
}

// --- API: Delete user(s) ---
export async function deleteWorkspaceUsers(userIds: string[]): Promise<void> {
  return withLoading(async () => {
    const useMock = isMockEnabled("api-users");
    if (useMock) {
      await delay(400 + Math.random() * 200);
      mockUsers = mockUsers.filter(u => !userIds.includes(u.id));
      return;
    } else {
      throw new Error("Real API not implemented");
    }
  });
}

// --- API: Reset mock data (for testing/demo) ---
export function resetMockWorkspaceUsers() {
  mockUsers = [...WORKSPACE_USERS];
}