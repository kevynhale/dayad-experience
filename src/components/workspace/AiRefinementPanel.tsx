import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { X, Sparkles, Send, Loader2 } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { AI_PERSONA_PROMPT, APP_CONTEXT_PROMPT } from '@/lib/aiPrompts';
import { DETAILED_APP_CONTEXT } from '@/lib/aiDataModels';
import { getAiChatCompletion, AiApiSettings } from '@/lib/aiApi';
import { showError } from '@/utils/toast';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

type Message = {
  sender: 'user' | 'ai';
  text: string;
};

type AiRefinementPanelProps = {
  field: 'problem' | 'outcome' | 'solution';
  initialValue: string;
  onClose: () => void;
  onApply: (field: 'problem' | 'outcome' | 'solution', refinedText: string) => void;
};

const AI_SETTINGS_KEY = 'aiApiSettings';

export function AiRefinementPanel({ field, initialValue, onClose, onApply }: AiRefinementPanelProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isApplying, setIsApplying] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const aiSettingsRef = useRef<AiApiSettings | null>(null);

  useEffect(() => {
    try {
      const savedSettings = localStorage.getItem(AI_SETTINGS_KEY);
      if (savedSettings) {
        aiSettingsRef.current = JSON.parse(savedSettings);
      }
    } catch (e) {
      console.error("Failed to load AI settings", e);
    }
  }, []);

  useEffect(() => {
    const getInitialResponse = async () => {
      if (!aiSettingsRef.current?.apiKey) {
        setMessages([
          { sender: 'user', text: initialValue },
          { sender: 'ai', text: "AI settings are not configured. Please configure them in the Workspace settings." }
        ]);
        setIsLoading(false);
        return;
      }

      setMessages([{ sender: 'user', text: initialValue }]);
      
      const initialApiMessages: { role: "user" | "system" | "assistant", content: string }[] = [
        { role: 'system', content: AI_PERSONA_PROMPT },
        { role: 'system', content: APP_CONTEXT_PROMPT },
        { role: 'system', content: DETAILED_APP_CONTEXT },
        { role: 'user', content: `Let's refine this ${field} statement:\n\n"${initialValue}"` }
      ];

      const result = await getAiChatCompletion(aiSettingsRef.current, initialApiMessages);

      if (result.success && result.data.content) {
        setMessages(prev => [...prev, { sender: 'ai', text: result.data.content }]);
      } else {
        const errorMessage = `Error: ${result.message}`;
        setMessages(prev => [...prev, { sender: 'ai', text: errorMessage }]);
        showError(`AI Error: ${result.message}`);
      }
      setIsLoading(false);
    };

    getInitialResponse();
  }, [field, initialValue]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !aiSettingsRef.current) return;
    
    const newMessages: Message[] = [...messages, { sender: 'user', text: input }];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    const apiMessages: { role: "user" | "system" | "assistant", content: string }[] = [
      { role: 'system', content: AI_PERSONA_PROMPT },
      { role: 'system', content: APP_CONTEXT_PROMPT },
      { role: 'system', content: DETAILED_APP_CONTEXT },
      ...newMessages.map(msg => ({
        role: msg.sender === 'ai' ? 'assistant' : 'user',
        content: msg.text
      }))
    ];

    const result = await getAiChatCompletion(aiSettingsRef.current, apiMessages);

    if (result.success && result.data.content) {
      setMessages(prev => [...prev, { sender: 'ai', text: result.data.content }]);
    } else {
      const errorMessage = `Error: ${result.message}`;
      setMessages(prev => [...prev, { sender: 'ai', text: errorMessage }]);
      showError(`AI Error: ${result.message}`);
    }
    setIsLoading(false);
  };

  const handleApply = async () => {
    if (!aiSettingsRef.current) {
      showError("Cannot apply refinement without AI settings.");
      return;
    }
    setIsApplying(true);

    const summarizationPrompt = `
      Based on our entire conversation so far, please synthesize the user's input into a single, refined ${field} statement.
      Your final output should be ONLY the refined statement itself, enclosed in quotation marks. Do not add any extra commentary or explanation.
      For example, if the refined statement is "Improve user onboarding for new teams", your entire response should be:
      "Improve user onboarding for new teams"
    `;

    const apiMessages: { role: "user" | "system" | "assistant", content: string }[] = [
      { role: 'system', content: AI_PERSONA_PROMPT },
      { role: 'system', content: APP_CONTEXT_PROMPT },
      { role: 'system', content: DETAILED_APP_CONTEXT },
      ...messages.map(msg => ({
        role: msg.sender === 'ai' ? 'assistant' : 'user',
        content: msg.text
      })),
      { role: 'user', content: summarizationPrompt }
    ];

    const result = await getAiChatCompletion(aiSettingsRef.current, apiMessages);

    if (result.success && result.data.content) {
      let refinedText = result.data.content.trim();
      if (refinedText.startsWith('"') && refinedText.endsWith('"')) {
        refinedText = refinedText.substring(1, refinedText.length - 1);
      }
      onApply(field, refinedText);
      onClose();
    } else {
      showError(`Failed to summarize: ${result.message}`);
    }
    setIsApplying(false);
  };

  return (
    <div className="absolute inset-0 bg-white z-10 flex flex-col border-l border-gray-200">
      <header className="p-4 border-b border-gray-200 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple-600" />
          <h3 className="font-semibold">Refine with AI</h3>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose} className="w-8 h-8">
          <X className="w-5 h-5" />
        </Button>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, index) => (
          <div key={index} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
            {msg.sender === 'ai' && (
              <Avatar className="w-8 h-8 flex-shrink-0">
                <AvatarFallback className="bg-purple-100 text-purple-700">
                  <Sparkles className="w-5 h-5" />
                </AvatarFallback>
              </Avatar>
            )}
            <div className={`p-3 rounded-lg max-w-xs md:max-w-sm ${msg.sender === 'user' ? 'bg-gray-100' : 'bg-purple-50'}`}>
              <div className="prose prose-sm max-w-none">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.text}</ReactMarkdown>
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex items-start gap-3">
            <Avatar className="w-8 h-8 flex-shrink-0">
              <AvatarFallback className="bg-purple-100 text-purple-700">
                <Sparkles className="w-5 h-5" />
              </AvatarFallback>
            </Avatar>
            <div className="p-3 rounded-lg bg-purple-50">
              <Loader2 className="w-5 h-5 animate-spin text-purple-700" />
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <footer className="p-4 border-t border-gray-200 flex-shrink-0">
        <div className="relative mb-2">
          <Textarea
            placeholder="Your response..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            className="pr-10"
          />
          <Button size="icon" onClick={handleSend} className="absolute right-2 bottom-2 w-8 h-8" disabled={isLoading || !input.trim()}>
            <Send className="w-4 h-4" />
          </Button>
        </div>
        <div className="flex justify-end">
          <Button onClick={handleApply} disabled={isApplying}>
            {isApplying && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            Apply Refinement
          </Button>
        </div>
      </footer>
    </div>
  );
}