import { eventWithTime } from '@rrweb/types';
import { Message } from '@/data/conversationModel';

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

/**
 * This is a mock function to generate a conversation piece using AI.
 * It simulates a network request and returns a question/answer pair.
 */
export async function generateConversationWithAI(
  topic: string,
  settings: AiSettings
): Promise<{ question: string; answer: string }> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));

  if (settings.apiKey === 'fail') {
    throw new Error("AI API Key is invalid.");
  }

  // Mock AI-generated content based on topic
  const smartReplies: Record<string, { question: string; answer: string }[]> = {
    Support: [
      { question: "My Wi-Fi is out again, what's going on?", answer: "I'm sorry to hear that. Let's run a diagnostic on your line to check for any local outages. Can you confirm your service address for me?" },
      { question: "I forgot my security question answer.", answer: "No problem. I can help you reset that. For security, I'll need to send a verification code to the phone number on your account." },
    ],
    Sales: [
      { question: "Does your premium plan include API access?", answer: "Yes, it does! Our premium plan includes full REST API access with a generous rate limit. I can send you the developer documentation if you'd like." },
      { question: "Can I get a trial extension?", answer: "I can certainly look into that for you. Could you tell me a bit about which features you're still hoping to evaluate?" },
    ],
    Billing: [
      { question: "Why was my card charged twice this month?", answer: "I can definitely clarify that for you. It looks like one charge was for your regular subscription and the other was for an add-on you enabled. I can pull up the details for you." },
      { question: "I need to update our company's VAT number.", answer: "I can take care of that. Please provide the new VAT number, and I'll update your billing profile immediately." },
    ],
  };

  const replies = smartReplies[topic] || [
    { question: "This is an AI-generated question.", answer: "And this is a smart, context-aware reply from the AI." }
  ];

  return replies[Math.floor(Math.random() * replies.length)];
}

export async function generateNextMessageWithAI(
  conversationHistory: Message[],
  inboxName: string,
  accountName: string,
  industry: string,
  settings: AiSettings
): Promise<string> {
  const lastMessage = conversationHistory[conversationHistory.length - 1];
  const nextSender = lastMessage.sender === 'contact' ? 'an agent' : 'the contact';

  const prompt = `
You are an AI simulating a conversation for a demo application.
The conversation is taking place in an inbox named "${inboxName}" for a company named "${accountName}" which is in the "${industry}" industry.

Here is the recent conversation history (latest message last):
${conversationHistory.slice(-5).map(m => `${m.sender === 'contact' ? 'Contact' : 'Agent'}: ${m.text}`).join('\n')}

Based on this context, generate the *next* message in the conversation.
The next message should be from ${nextSender}.
The message should be a single, short, and realistic sentence. Do not add any prefixes like "Agent:" or "Contact:".
`;

  const response = await fetch(settings.apiUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${settings.apiKey}`,
    },
    body: JSON.stringify({
      model: settings.modelName,
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 50,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ message: response.statusText }));
    throw new Error(`AI API request failed with status ${response.status}: ${errorData.error?.message || 'Unknown error'}`);
  }

  const data = await response.json();
  return data.choices[0]?.message?.content.trim() || "I'm not sure how to respond to that.";
}

/**
 * Performs a real API call to test the AI provider connection.
 */
export async function testAiConnection(settings: AiSettings): Promise<boolean> {
  if (!settings.apiKey) {
    throw new Error("API Key is required.");
  }
  if (!settings.apiUrl.startsWith('https://')) {
    throw new Error("Invalid API Endpoint URL. Must start with https://");
  }
  if (!settings.modelName) {
    throw new Error("Model Name is required.");
  }

  try {
    const response = await fetch(settings.apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${settings.apiKey}`,
      },
      body: JSON.stringify({
        model: settings.modelName,
        // A minimal payload for a test, common in chat completion APIs
        messages: [{ role: 'user', content: 'Hello, world!' }],
        max_tokens: 10,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: response.statusText }));
      throw new Error(`API request failed with status ${response.status}: ${errorData.error?.message || 'Unknown error'}`);
    }

    // We don't need to do anything with the response, just that it was successful.
    return true;
  } catch (error) {
    if (error instanceof Error) {
      // Re-throw with a more user-friendly message if it's a network error
      if (error.message.includes('Failed to fetch')) {
        throw new Error('Network error: Could not connect to the API endpoint.');
      }
      throw error;
    }
    throw new Error('An unknown error occurred during the connection test.');
  }
}