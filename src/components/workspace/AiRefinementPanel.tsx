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

const MOCK_AI_QUESTIONS = {
  problem: [
    "That's a good start. To really nail down the problem, could you describe a specific scenario where a user experiences this? For example, what job is the user trying to do when they get stuck?",
    "Interesting. Who is the primary user this problem affects? Are there secondary users we should also consider?",
    "How frequently does this problem occur? Is it a minor annoyance or a major blocker for users?",
    "What are users doing right now to work around this problem? Understanding their current behavior can reveal a lot.",
  ],
  outcome: [
    "Measurable outcomes are key. How would we know if we've successfully achieved this? Could we tie this to a metric like 'time to first value' or 'feature adoption rate'?",
    "That's a clear outcome. From the business perspective, how does achieving this outcome contribute to our larger goals, like revenue or user retention?",
    "What would be the earliest, most basic indicator that we're on the right track with this outcome?",
    "Let's think about the counter-metrics. If we achieve this outcome, is there anything that could unintentionally get worse? For example, could it increase support tickets?",
  ],
  solution: [
    "This solution seems plausible. Have you considered the potential technical constraints or how this might affect other parts of the user journey, like the initial setup for new accounts?",
    "What's the simplest possible version of this solution we could build to test our hypothesis? Let's think in terms of an MVP.",
    "How does this solution align with our existing design patterns and components in the GoTo app? Consistency is important for usability.",
    "Are there any alternative solutions we've considered? It's good practice to explore a few options before committing.",
  ],
};

export function AiRefinementPanel({ field, initialValue, onClose, onApply }: AiRefinementPanelProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isApplying, setIsApplying] = useState(false);
  const questionIndexRef = useRef(0);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Simulate initial AI response
    setTimeout(() => {
      setMessages([
        { sender: 'user', text: initialValue },
        { sender: 'ai', text: MOCK_AI_QUESTIONS[field][0] }
      ]);
      questionIndexRef.current = 1;
      setIsLoading(false);
    }, 1000);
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

    // Simulate AI response by cycling through questions
    setTimeout(() => {
      const questions = MOCK_AI_QUESTIONS[field];
      const nextQuestion = questions[questionIndexRef.current % questions.length];
      questionIndexRef.current += 1;
      setMessages(prev => [...prev, { sender: 'ai', text: nextQuestion }]);
      setIsLoading(false);
    }, 1500);
  };

  const handleApply = () => {
    setIsApplying(true);
    // Simulate a summarization process
    setTimeout(() => {
      const userMessages = messages
        .filter(m => m.sender === 'user')
        .map(m => m.text)
        .join('\n\n');
      
      const summary = `Based on our discussion, the refined ${field} statement is as follows:\n\n"${userMessages}"\n\nThis synthesized statement captures the key details and considerations we've explored, providing a solid foundation for the next steps.`;
      
      onApply(field, summary);
      setIsApplying(false);
      onClose();
    }, 2000);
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
          <Button onClick={handleApply} disabled={isApplying}>
            {isApplying && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            Apply Refinement
          </Button>
        </div>
      </footer>
    </div>
  );
}