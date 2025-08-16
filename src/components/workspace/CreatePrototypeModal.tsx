import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { ArrowRight, Sparkles, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

type CreatePrototypeModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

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

export function CreatePrototypeModal({ open, onOpenChange }: CreatePrototypeModalProps) {
  const [step, setStep] = useState(1);
  const [problem, setProblem] = useState('');
  const [outcome, setOutcome] = useState('');
  const [solution, setSolution] = useState('');
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  const [refiningState, setRefiningState] = useState({
    problem: false,
    outcome: false,
    solution: false,
  });

  const handleRefine = (field: 'problem' | 'outcome' | 'solution') => {
    setRefiningState(prev => ({ ...prev, [field]: true }));
    setTimeout(() => {
      if (field === 'problem') setProblem(prev => `**User Problem:** ${prev}\n\n**AI Refinement:** A clearer way to state this problem is focusing on the core user frustration, which seems to be the difficulty in discovering new features after the initial onboarding.`);
      if (field === 'outcome') setOutcome(prev => `**Desired Outcome:** ${prev}\n\n**AI Refinement:** The ideal customer outcome is for users to feel confident and proficient with the product's main features within the first five minutes of use, leading to higher activation rates.`);
      if (field === 'solution') setSolution(prev => `**Proposed Solution:** ${prev}\n\n**AI Refinement:** A multi-step, interactive onboarding flow appears to be the most effective solution. This could involve a combination of a guided tour and a checklist of key actions.`);
      setRefiningState(prev => ({ ...prev, [field]: false }));
    }, 1500);
  };

  const handleOptionToggle = (option: string) => {
    setSelectedOptions(prev => 
      prev.includes(option) ? prev.filter(o => o !== option) : [...prev, option]
    );
  };

  const renderStep1 = () => (
    <>
      <DialogHeader>
        <DialogTitle>Step 1: Gather Information</DialogTitle>
      </DialogHeader>
      <div className="py-4 space-y-6">
        <AiInteractionBlock
          label="What is the problem?"
          placeholder="Describe the user problem you are trying to solve."
          value={problem}
          onChange={setProblem}
          onRefine={() => handleRefine('problem')}
          isRefining={refiningState.problem}
        />
        <AiInteractionBlock
          label="What is the customer outcome?"
          placeholder="What will the customer be able to do after this problem is solved?"
          value={outcome}
          onChange={setOutcome}
          onRefine={() => handleRefine('outcome')}
          isRefining={refiningState.outcome}
        />
        <AiInteractionBlock
          label="What is the solution?"
          placeholder="Briefly describe your proposed solution."
          value={solution}
          onChange={setSolution}
          onRefine={() => handleRefine('solution')}
          isRefining={refiningState.solution}
        />
      </div>
      <DialogFooter>
        <DialogClose asChild>
          <Button type="button" variant="outline">Cancel</Button>
        </DialogClose>
        <Button type="button" onClick={() => setStep(2)} disabled={!problem || !outcome || !solution}>
          Next <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </DialogFooter>
    </>
  );

  const renderStep2 = () => (
    <>
      <DialogHeader>
        <DialogTitle>Step 2: Choose a Solution</DialogTitle>
      </DialogHeader>
      <div className="py-4 space-y-4">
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
      <DialogFooter>
        <Button type="button" variant="outline" onClick={() => setStep(1)}>Back</Button>
        <Button type="button" onClick={() => setStep(3)} disabled={selectedOptions.length === 0}>Next</Button>
      </DialogFooter>
    </>
  );

  const renderStep3 = () => (
    <>
      <DialogHeader>
        <DialogTitle>Step 3: Implementation Details</DialogTitle>
      </DialogHeader>
      <div className="py-4 space-y-4">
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
      <DialogFooter>
        <Button type="button" variant="outline" onClick={() => setStep(2)}>Back</Button>
        <DialogClose asChild>
          <Button type="button">Finish</Button>
        </DialogClose>
      </DialogFooter>
    </>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}
        {step === 3 && renderStep3()}
      </DialogContent>
    </Dialog>
  );
}