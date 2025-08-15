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

export async function analyzeSession(settings: AiApiSettings, events: any[]): Promise<TestResult> {
  const { apiKey, apiUrl, modelName } = settings;

  const prompt = `
    You are an expert UX analyst. Analyze the following user session from rrweb events and provide a concise summary of key findings. Format your response in clean Markdown, but DO NOT wrap the entire response in a code block.

    Focus on these key areas:
    1.  **Main User Goal:** What was the user likely trying to achieve?
    2.  **Key Takeaways:** Provide 2-3 bullet points summarizing the most important observations (e.g., successes, struggles, unexpected behavior).
    3.  **Actionable Suggestions:** List 1-2 concrete suggestions for improving the user experience based on this session.

    Keep the analysis brief and to the point.

    Here are the rrweb events for the session:
    ${JSON.stringify(events)}
  `;

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: modelName,
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 2048,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      const errorMessage = data?.error?.message || response.statusText || 'Unknown error';
      return { success: false, message: `API Error (${response.status}): ${errorMessage}` };
    }

    const analysis = data.choices?.[0]?.message?.content || "No analysis returned from AI.";
    return { success: true, message: analysis };
  } catch (error: any) {
    return { success: false, message: `Network Error: ${error.message}` };
  }
}