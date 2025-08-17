export interface AiApiSettings {
  apiKey: string;
  apiUrl: string;
  modelName: string;
}

export interface TestResult {
  success: boolean;
  message: string;
  data?: any;
  content?: string;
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

export async function getAiChatCompletion(
  settings: AiApiSettings,
  messages: { role: 'system' | 'user' | 'assistant'; content: string }[],
): Promise<TestResult> {
  const { apiKey, apiUrl, modelName } = settings;

  if (!apiKey || !apiUrl || !modelName) {
    return { success: false, message: "AI settings are incomplete." };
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
        messages: messages,
        max_tokens: 1024,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      const errorMessage = data?.error?.message || response.statusText || 'Unknown error';
      return { success: false, message: `API Error (${response.status}): ${errorMessage}` };
    }

    const content = data.choices?.[0]?.message?.content;
    if (!content) {
      return { success: false, message: "No content returned from AI." };
    }

    // FIXED: Correct object property assignment
    return { success: true, message: "Success", content };
  } catch (error: any) {
    return { success: false, message: `Network Error: ${error.message}` };
  }
}


export async function analyzeSession(settings: AiApiSettings, events: any[]): Promise<TestResult> {
  const { apiKey, apiUrl, modelName } = settings;

  const prompt = `
    You are an expert UX analyst. Analyze the following user session from rrweb events.
    Your response MUST be a valid JSON object with two keys: "scores" and "analysis".

    1.  **scores**: An object containing four numerical scores from 0 to 100.
        - "usability": A score from 0-100 representing overall ease of use.
        - "taskCompletion": A score from 0-100 representing the likelihood the user completed their primary goal. 100 means fully completed.
        - "efficiency": A score from 0-100 comparing the user's steps/time to an ideal path. 100 is most efficient.
        - "error": A score from 0-100 representing the absence of friction. 100 means no errors or friction, 0 means the user was completely blocked by errors.

    2.  **analysis**: A string containing a concise summary of key findings in clean Markdown. DO NOT wrap this markdown in a code block. Focus on:
        - **Main User Goal:** What was the user likely trying to achieve?
        - **Key Takeaways:** 2-3 bullet points summarizing important observations.
        - **Actionable Suggestions:** 1-2 concrete suggestions for improvement.

    Example JSON output format:
    {
      "scores": {
        "usability": 78,
        "taskCompletion": 100,
        "efficiency": 80,
        "error": 90
      },
      "analysis": "### Main User Goal\\nThe user was trying to...\\n..."
    }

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

    const content = data.choices?.[0]?.message?.content;
    if (!content) {
      return { success: false, message: "No content returned from AI." };
    }
    try {
      const cleanedContent = content.replace(/^```json\n/, '').replace(/\n```$/, '');
      const parsedData = JSON.parse(cleanedContent);
      if (parsedData.scores && parsedData.analysis) {
        return { success: true, message: "Analysis successful", ...parsedData };
      } else {
        return { success: false, message: "AI response is missing 'scores' or 'analysis' key." };
      }
    } catch (e) {
      console.error("Failed to parse AI JSON response:", e);
      return { success: true, message: "Analysis successful (fallback)", analysis: content };
    }
  } catch (error: any) {
    return { success: false, message: `Network Error: ${error.message}` };
  }
}