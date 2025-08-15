import { eventWithTime } from '@rrweb/types';

type AiSettings = {
  apiKey: string;
  apiUrl: string;
  modelName: string;
};

/**
 * This is a mock analysis function. It simulates a network request 
 * to an AI provider and returns a plausible-looking analysis.
 * In a real application, this would be replaced with a `fetch` call.
 */
export async function analyzeSessionWithAI(
  events: eventWithTime[],
  settings: AiSettings
): Promise<string> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 2000));

  // Simulate API call failure for demonstration purposes
  if (settings.apiKey === 'fail') {
    throw new Error("Invalid API Key provided.");
  }
  if (!settings.apiUrl.startsWith('https://')) {
    throw new Error("Invalid API Endpoint URL. Must start with https://");
  }

  // Simulate a successful response with a summary of the session
  const eventCount = events.length;
  if (eventCount < 2) {
    return "Session has too few events to analyze.";
  }
  const duration = (events[eventCount - 1].timestamp - events[0].timestamp) / 1000;
  
  const analysis = `
Session Analysis Complete
-------------------------
Model Used: ${settings.modelName}
Session Duration: ${duration.toFixed(2)} seconds
Total Events: ${eventCount}

Summary:
The user session involved navigating through the application and interacting with various UI elements. The user appeared to be exploring core features.

Key Actions Identified:
1.  Application loaded and initial view rendered.
2.  User navigated between different sections of the app.
3.  Interaction with data tables and forms was observed.
4.  The session ended after approximately ${ (duration * 0.4).toFixed(1) } seconds of activity.

Potential User Intent:
The user was likely evaluating the application's functionality or searching for specific information.

Suggested Improvements:
- The primary navigation flow appears to be working as expected.
- Consider adding tooltips to complex UI elements to improve user guidance.
  `;

  return analysis.trim();
}