import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ArrowRight, Sparkles, Loader2, X, ArrowLeft, Send } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { GoToGLogoIcon } from '@/components/icons/GoToGLogoIcon';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { AI_PERSONA_PROMPT, APP_CONTEXT_PROMPT } from '@/lib/aiPrompts';
import { DETAILED_APP_CONTEXT } from '@/lib/aiDataModels';
import { getAiChatCompletion, AiApiSettings } from '@/lib/aiApi';
import { showError, showSuccess } from '@/utils/toast';

const AI_SETTINGS_KEY = 'aiApiSettings';
const DRAFT_KEY = 'prototypeWizardDraft';

const MARKDOWN_TEMPLATE = `
# Software Product Proposal

## 1. Title & One-Sentence Summary
- **What is the product or feature name?**
- **Can you summarize the idea in one sentence?**

---

## 2. Problem Statement
- **Who is the target user or customer?**
- **What problem or pain point are they experiencing?**
- **Why is solving this important?**
- **Do you have any real-world examples, user quotes, or supporting data?**

---

## 3. Research & Data Validation
- **What evidence or feedback supports the existence of this problem?**
- **Are there current solutions or competitors? What are their shortcomings?**
- **What assumptions are you making that should be validated?**
- **Any relevant market or user research insights?**

---

## 4. Customer Outcomes & Jobs to be Done
- **What tasks or jobs are users trying to accomplish?**
- **How would this idea improve their experience or address their need?**
- **Describe the ideal user outcome or end state.**

---

## 5. Success Metrics
- **What metrics or KPIs would show that this idea is successful?**
- **How can you measure user or business impact?**
- **If known, what is today’s baseline for these metrics?**

---

## 6. Solution Proposal(s)
- **Briefly describe your proposed solution(s).**
- **Are there alternative approaches? If so, why is this one preferred?**
- **How does this solution address the problem and outcomes?**
- **What risks, challenges, or dependencies do you foresee?**
- **Include sketches, diagrams, or mockups if available.**

---

## 7. Appendix / Supporting Data (Optional)
- **Include any supporting documents, research, links, or additional data.**
`;

type Message = {
  sender: 'user' | 'ai';
  text: string;
};

function AiChat({ onGenerate, onSkip }: { onGenerate: (messages: Message[]) => void; onSkip: () => void }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const aiSettingsRef = useRef<AiApiSettings | null>(null);

  useEffect(() => {
    try {
      const savedSettings = localStorage.getItem(AI_SETTINGS_KEY);
      if (savedSettings) aiSettingsRef.current = JSON.parse(savedSettings);
    } catch (e) { console.error("Failed to load AI settings", e); }

    const getInitialMessage = async () => {
      if (!aiSettingsRef.current?.apiKey) {
        setMessages([{ sender: 'ai', text: "AI settings are not configured. You can skip this step and fill out the form directly, or configure your settings in the Workspace." }]);
        setIsLoading(false);
        return;
      }
      const initialPrompt = "Hello! I'm here to help you draft your product proposal. I'll ask you a series of questions based on the standard template. Let's start with the first section: **Title & One-Sentence Summary**. What is the name of your product or feature?";
      setMessages([{ sender: 'ai', text: initialPrompt }]);
      setIsLoading(false);
    };
    getInitialMessage();
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || !aiSettingsRef.current) return;
    
    const newMessages: Message[] = [...messages, { sender: 'user', text: input }];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    const apiMessages = [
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

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, index) => (
          <div key={index} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
            {msg.sender === 'ai' && (
              <Avatar className="w-8 h-8 flex-shrink-0">
                <AvatarFallback className="bg-purple-100 text-purple-700"><Sparkles className="w-5 h-5" /></AvatarFallback>
              </Avatar>
            )}
            <div className={`p-3 rounded-lg max-w-md ${msg.sender === 'user' ? 'bg-gray-100' : 'bg-purple-50'}`}>
              <div className="prose prose-sm max-w-none"><ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.text}</ReactMarkdown></div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex items-start gap-3">
            <Avatar className="w-8 h-8 flex-shrink-0"><AvatarFallback className="bg-purple-100 text-purple-700"><Sparkles className="w-5 h-5" /></AvatarFallback></Avatar>
            <div className="p-3 rounded-lg bg-purple-50"><Loader2 className="w-5 h-5 animate-spin text-purple-700" /></div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>
      <div className="p-4 border-t border-gray-200">
        <div className="relative mb-2">
          <Textarea
            placeholder="Your response..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
            className="pr-10"
            disabled={isLoading}
          />
          <Button size="icon" onClick={handleSend} className="absolute right-2 bottom-2 w-8 h-8" disabled={isLoading || !input.trim()}>
            <Send className="w-4 h-4" />
          </Button>
        </div>
        <div className="flex justify-between items-center">
          <Button variant="ghost" onClick={onSkip}>Skip to Form</Button>
          <Button onClick={() => onGenerate(messages)} disabled={messages.length <= 1}>Generate Proposal from Chat</Button>
        </div>
      </div>
    </div>
  );
}

export default function CreatePrototypeWizard() {
  const navigate = useNavigate();
  const [step, setStep] = useState<'ai' | 'form'>('ai');
  const [markdownContent, setMarkdownContent] = useState(MARKDOWN_TEMPLATE);
  const [isGenerating, setIsGenerating] = useState(false);
  const aiSettingsRef = useRef<AiApiSettings | null>(null);

  useEffect(() => {
    const savedDraft = localStorage.getItem(DRAFT_KEY);
    if (savedDraft) {
      const draft = JSON.parse(savedDraft);
      setStep(draft.step || 'ai');
      setMarkdownContent(draft.markdownContent || MARKDOWN_TEMPLATE);
    }
    try {
      const savedSettings = localStorage.getItem(AI_SETTINGS_KEY);
      if (savedSettings) aiSettingsRef.current = JSON.parse(savedSettings);
    } catch (e) { console.error("Failed to load AI settings", e); }
  }, []);

  const saveDraft = () => {
    const draft = { step, markdownContent };
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    showSuccess("Draft saved!");
  };

  const handleSkip = () => {
    setMarkdownContent(MARKDOWN_TEMPLATE);
    setStep('form');
  };

  const handleGenerateProposal = async (messages: Message[]) => {
    if (!aiSettingsRef.current) {
      showError("AI settings not configured.");
      return;
    }
    setIsGenerating(true);
    const generationPrompt = `Based on the following conversation, please fill out the provided markdown template for a Software Product Proposal. Populate each section as completely as possible based on the user's answers. If a section was not discussed, leave the questions in that section as they are. Your output should be ONLY the filled-out markdown content.

CONVERSATION:
${messages.map(m => `${m.sender === 'ai' ? 'AI' : 'User'}: ${m.text}`).join('\n')}

MARKDOWN TEMPLATE TO FILL:
${MARKDOWN_TEMPLATE}
`;
    const apiMessages = [
      { role: 'system', content: "You are an expert Product Manager helping a user fill out a product proposal form based on a conversation." },
      { role: 'user', content: generationPrompt }
    ];
    const result = await getAiChatCompletion(aiSettingsRef.current, apiMessages);
    if (result.success && result.data.content) {
      setMarkdownContent(result.data.content);
      setStep('form');
    } else {
      showError(`Failed to generate proposal: ${result.message}`);
    }
    setIsGenerating(false);
  };

  const handleCancel = () => {
    localStorage.removeItem(DRAFT_KEY);
    navigate(-1);
  };

  const handleFinish = () => {
    localStorage.removeItem(DRAFT_KEY);
    navigate("/goto-workspace");
  };

  return (
    <div className="fixed inset-0 z-[200] bg-black/75 flex items-center justify-center">
      <div className="bg-white w-full h-full max-w-5xl max-h-[90vh] rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden">
        <header className="flex items-center justify-between p-6 border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-gray-100">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <GoToGLogoIcon className="w-8 h-8" />
            <div>
              <h1 className="text-2xl font-bold">Create a Prototype</h1>
              <p className="text-sm text-gray-500">AI-Powered Wizard</p>
            </div>
          </div>
          <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-gray-100">
            <X className="w-6 h-6" />
          </button>
        </header>
        
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold">
            {step === 'ai' ? 'Step 1: Draft with AI' : 'Step 2: Review and Edit Proposal'}
          </h2>
        </div>

        <div className="flex-1 min-h-0">
          {isGenerating ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-600">
              <Loader2 className="w-8 h-8 animate-spin mb-4" />
              <p className="font-semibold">Generating your proposal...</p>
              <p className="text-sm">This may take a moment.</p>
            </div>
          ) : step === 'ai' ? (
            <AiChat onGenerate={handleGenerateProposal} onSkip={handleSkip} />
          ) : (
            <Textarea
              value={markdownContent}
              onChange={(e) => setMarkdownContent(e.target.value)}
              className="w-full h-full resize-none border-0 rounded-none p-6 text-base"
              placeholder="Fill out your product proposal here..."
            />
          )}
        </div>

        <div className="p-6 border-t border-gray-200 flex justify-between items-center flex-shrink-0">
          <div>
            <Button type="button" variant="outline" onClick={handleCancel}>Cancel</Button>
            <Button type="button" variant="ghost" onClick={saveDraft} className="ml-2">Save Draft</Button>
          </div>
          <div className="flex items-center gap-2">
            {step === 'form' && <Button type="button" variant="outline" onClick={() => setStep('ai')}>Back to AI Chat</Button>}
            <Button type="button" onClick={handleFinish}>Finish</Button>
          </div>
        </div>
      </div>
    </div>
  );
}