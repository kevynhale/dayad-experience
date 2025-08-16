import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { ArrowRight, Sparkles, Loader2, X, ArrowLeft } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { GoToGLogoIcon } from '@/components/icons/GoToGLogoIcon';
import { AiRefinementPanel } from '@/components/workspace/AiRefinementPanel';

const AiInteractionBlock = ({ label, placeholder, value, onChange, onRefine, isRefining }: { label: string, placeholder: string, value: string, onChange: (val: string) => void, onRefine: () => void, isRefining: boolean }) => {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>
      <Textarea
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="min-h-[100px]"
      />
      <div className="text-right mt-2">
        <Button variant="outline" size="sm" onClick={onRefine} disabled={isRefining || !value}>
          {isRefining ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <Sparkles className="w-4 h-4 mr-2" />
          )}
          Refine with AI
        </Button>
      </div>
    </div>
  );
};

const MOCK_OPTIONS = [
  "Option A: A streamlined user interface with a simplified navigation.",
  "Option B: A guided tour that walks users through the key features.",
  "Option C: An interactive checklist to encourage feature adoption.",
  "Option D: Gamification elements to increase user engagement.",
];

const MOCK_IMPLEMENTATION = {
  featureFlag: "enable-new-onboarding-prototype",
  description: `
### Step 1: Welcome Modal
- Display a welcome modal upon first login.
- Briefly explain the value proposition.

### Step 2: Interactive Tour
- Use a library like Shepherd.js to create a guided tour.
- Highlight key UI elements and explain their function.

### Step 3: Checklist
- Show a checklist of initial setup tasks.
- Mark tasks as complete as the user performs them.
  `
};

const DRAFT_KEY = 'prototypeWizardDraft';

export default function CreatePrototypeWizard() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [problem, setProblem] = useState('');
  const [outcome, setOutcome] = useState('');
  const [solution, setSolution] = useState('');
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [refiningField, setRefiningField] = useState<'problem' | 'outcome' | 'solution' | null>(null);

  useEffect(() => {
    const savedDraft = localStorage.getItem(DRAFT_KEY);
    if (savedDraft) {
      const draft = JSON.parse(savedDraft);
      setStep(draft.step || 1);
      setProblem(draft.problem || '');
      setOutcome(draft.outcome || '');
      setSolution(draft.solution || '');
      setSelectedOptions(draft.selectedOptions || []);
    }
  }, []);

  const saveDraft = () => {
    const draft = { step, problem, outcome, solution, selectedOptions };
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  };

  const handleApplyRefinement = (field: 'problem' | 'outcome' | 'solution', refinedText: string) => {
    if (field === 'problem') setProblem(refinedText);
    if (field === 'outcome') setOutcome(refinedText);
    if (field === 'solution') setSolution(refinedText);
  };

  const handleOptionToggle = (option: string) => {
    setSelectedOptions(prev => 
      prev.includes(option) ? prev.filter(o => o !== option) : [...prev, option]
    );
  };

  const handleNext = () => {
    saveDraft();
    setStep(s => s + 1);
  };

  const handleBack = () => {
    saveDraft();
    setStep(s => s - 1);
  };

  const handleCancel = () => {
    localStorage.removeItem(DRAFT_KEY);
    navigate(-1);
  };

  const handleFinish = () => {
    localStorage.removeItem(DRAFT_KEY);
    navigate("/goto-workspace");
  };

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <AiInteractionBlock
            label="What is the problem?"
            placeholder="Describe the user problem you are trying to solve."
            value={problem}
            onChange={setProblem}
            onRefine={() => setRefiningField('problem')}
            isRefining={false}
          />
        );
      case 2:
        return (
          <AiInteractionBlock
            label="What is the customer outcome?"
            placeholder="What will the customer be able to do after this problem is solved?"
            value={outcome}
            onChange={setOutcome}
            onRefine={() => setRefiningField('outcome')}
            isRefining={false}
          />
        );
      case 3:
        return (
          <AiInteractionBlock
            label="What is the solution?"
            placeholder="Briefly describe your proposed solution."
            value={solution}
            onChange={setSolution}
            onRefine={() => setRefiningField('solution')}
            isRefining={false}
          />
        );
      case 4:
        return (
          <div className="space-y-4">
            <p>Based on your input, here are a few options. Please select which ones to continue with.</p>
            <div className="space-y-2">
              {MOCK_OPTIONS.map(option => (
                <div key={option} className="flex items-start space-x-3 p-3 border rounded-md has-[:checked]:bg-gray-50">
                  <Checkbox
                    id={option}
                    checked={selectedOptions.includes(option)}
                    onCheckedChange={() => handleOptionToggle(option)}
                  />
                  <label htmlFor={option} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    {option}
                  </label>
                </div>
              ))}
            </div>
          </div>
        );
      case 5:
        return (
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold">Feature Flag</h4>
              <code className="bg-gray-100 p-2 rounded-md block mt-1 text-sm">{MOCK_IMPLEMENTATION.featureFlag}</code>
            </div>
            <div>
              <h4 className="font-semibold">Description of Steps</h4>
              <div className="prose prose-sm mt-1 max-w-none border p-4 rounded-md bg-gray-50">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{MOCK_IMPLEMENTATION.description}</ReactMarkdown>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const getStepTitle = () => {
    switch (step) {
      case 1: return "Step 1: Define the Problem";
      case 2: return "Step 2: Define the Outcome";
      case 3: return "Step 3: Propose a Solution";
      case 4: return "Step 4: Choose a Solution";
      case 5: return "Step 5: Implementation Details";
      default: return "Create a Prototype";
    }
  };

  const isNextDisabled = () => {
    switch (step) {
      case 1: return !problem;
      case 2: return !outcome;
      case 3: return !solution;
      case 4: return selectedOptions.length === 0;
      default: return false;
    }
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
          <h2 className="text-xl font-semibold">{getStepTitle()}</h2>
        </div>

        <div className="p-6 overflow-y-auto flex-1 relative">
          <div className={`transition-all duration-300 ${refiningField ? 'w-1/2 pr-3' : 'w-full'}`}>
            {renderStepContent()}
          </div>
          {refiningField && (
            <div className="absolute top-0 right-0 h-full w-1/2 pl-3">
              <AiRefinementPanel
                field={refiningField}
                initialValue={
                  refiningField === 'problem' ? problem :
                  refiningField === 'outcome' ? outcome :
                  solution
                }
                onClose={() => setRefiningField(null)}
                onApply={handleApplyRefinement}
              />
            </div>
          )}
        </div>

        <div className="p-6 border-t border-gray-200 flex justify-between items-center">
          <div>
            <Button type="button" variant="outline" onClick={handleCancel}>Cancel</Button>
            <Button type="button" variant="ghost" onClick={saveDraft} className="ml-2">Save Draft</Button>
          </div>
          <div className="flex items-center gap-2">
            {step > 1 && <Button type="button" variant="outline" onClick={handleBack}>Back</Button>}
            {step < 5 ? (
              <Button type="button" onClick={handleNext} disabled={isNextDisabled()}>
                Next <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button type="button" onClick={handleFinish}>Finish</Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}