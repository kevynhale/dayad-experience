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
    You are an expert UX analyst. Your task is to analyze a user session recording provided as a series of rrweb events. Based on these events, provide a detailed analysis covering the following categories. Please format your response in Markdown.

    **1. User Journey & Navigation Flows:**
    - **Sequence of actions:** Detail the primary sequence of actions (clicks, hovers, scrolls, page/view visits).
    - **Entry and exit points:** Identify where the user started and ended their session.
    - **User flow analysis:** Comment on any hesitation, repeated actions, or points where the user seemed to abandon a flow.

    **2. Usage Patterns & Bottlenecks:**
    - **Time analysis:** Identify actions or steps that took longer than might be expected (based on time between events).
    - **Repetitive actions:** Note any areas where the user gets stuck or revisits repeatedly.

    **3. Errors/Confusion Points:**
    - **Error messages:** List any error messages that were displayed to the user.
    - **Rage clicks:** Identify any rapid, repetitive actions (e.g., clicking the same button multiple times in quick succession).
    - **Help seeking:** Note any frequent use of help icons or tooltips.

    **4. Form Interactions:**
    - **Typing patterns:** Analyze typing behavior, including corrections and hesitations in form fields.
    - **Field analysis:** Mention any fields that were skipped or revisited.
    - **Submission issues:** Note any problems with form submission.

    **5. Engagement Signals:**
    - **Time on page/feature:** Estimate the time spent in different sections or using specific features.
    - **Feature adoption:** Comment on which features were used versus those that were ignored.
    - **Drop-off points:** Identify where user engagement seems to drop off.

    **6. Common User Goals:**
    - **Goal achievement:** Based on the entire session, what was the most likely goal of the user, and was it achieved?

    **7. Suggestions for Improvement:**
    - **Actionable recommendations:** Provide direct, actionable recommendations to improve the user experience based on friction points, abandoned flows, or unclear steps identified in your analysis.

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