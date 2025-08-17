/**
 * Mock API for managing integration connections.
 * Uses localStorage for mock state, and respects the mock toggle for each integration.
 */

const CONNECTIONS_KEY = "integrationConnections";

// Helper to get/set connection state in localStorage
function getConnections(): Record<string, { connected: boolean }> {
  try {
    return JSON.parse(localStorage.getItem(CONNECTIONS_KEY) || "{}");
  } catch {
    return {};
  }
}
function setConnections(conns: Record<string, { connected: boolean }>) {
  localStorage.setItem(CONNECTIONS_KEY, JSON.stringify(conns));
}

// Helper to check if mock is enabled for an integration
function isMockEnabled(integrationId: string) {
  try {
    const config = JSON.parse(localStorage.getItem("workspaceApiMockConfig") || "{}");
    return config[integrationId] !== undefined ? !!config[integrationId] : true;
  } catch {
    return true;
  }
}

/**
 * Create (or update) a connection for an integration.
 * If mock is enabled, always succeeds and sets connected=true.
 */
export async function createIntegrationConnection(integrationId: string): Promise<{ success: boolean }> {
  // Simulate network delay
  await new Promise(res => setTimeout(res, 600));
  const mock = isMockEnabled(integrationId);
  if (mock) {
    const conns = getConnections();
    conns[integrationId] = { connected: true };
    setConnections(conns);
    return { success: true };
  }
  // Real API would go here
  return { success: false };
}

/**
 * Get the connection state of all integrations.
 * If mock is enabled, returns the localStorage state.
 */
export async function getAllIntegrationConnections(): Promise<{ [integrationId: string]: { connected: boolean } }> {
  // Simulate network delay
  await new Promise(res => setTimeout(res, 400));
  return getConnections();
}