import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { X, Sparkles, Send, Loader2 } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { AI_PERSONA_PROMPT, APP_CONTEXT_PROMPT } from '@/lib/aiPrompts';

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

const MOCK_AI_RESPONSES = {
  problem: "That's a good start. To really nail down the problem, could you describe a specific scenario where a user experiences this? For example, what job is the user trying to do when they get stuck?",
  outcome: "Measurable outcomes are key. How would we know if we've successfully achieved this? Could we tie this to a metric like 'time to first value' or 'feature adoption rate'?",
  solution: "This solution seems plausible. Have you considered the potential technical constraints or how this might affect other parts of the user journey, like the initial setup for new accounts?",
};

export function AiRefinementPanel({ field, initialValue, onClose, onApply }: AiRefinementPanelProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Simulate initial AI response
    setTimeout(() => {
      setMessages([
        { sender: 'user', text: initialValue },
        { sender: 'ai', text: MOCK_AI_RESPONSES[field] }
      ]);
      setIsLoading(false);
    }, 1500);
  }, [field, initialValue]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const newMessages: Message[] = [...messages, { sender: 'user', text: input }];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, { sender: 'ai', text: `That's a great point. Building on that, what if we also considered the impact on mobile users? How would this solution adapt to a smaller screen?` }]);
      setIsLoading(false);
    }, 1500);
  };

  const handleApply = () => {
    const lastAiMessage = messages.filter(m => m.sender === 'ai').pop();
    if (lastAiMessage) {
      onApply(field, lastAiMessage.text);
    }
    onClose();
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
              <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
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
          <Button onClick={handleApply}>Apply Refinement</Button>
        </div>
      </footer>
    </div>
  );
}