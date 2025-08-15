export interface AiApiSettings {
  apiKey: string;
  apiUrl: string;
  modelName: string;
}

export interface TestResult {
  success: boolean;
  message: string;
  data?: any;
}

export async function testAiConnection(settings: AiApiSettings): Promise<TestResult> {
  const { apiKey, apiUrl, modelName } = settings;

  if (!apiKey || !apiUrl || !modelName) {
    return { success: false, message: "API Key, URL, and Model Name are required." };
  }

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: modelName,
        messages: [{ role: 'user', content: 'This is a test connection request.' }],
        max_tokens: 10,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      const errorMessage = data?.error?.message || response.statusText || 'Unknown error';
      return { success: false, message: `API Error (${response.status}): ${errorMessage}` };
    }

    return { success: true, message: "Connection successful!", data };
  } catch (error: any) {
    return { success: false, message: `Network Error: ${error.message}` };
  }
}