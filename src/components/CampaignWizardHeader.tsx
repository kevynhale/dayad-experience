import React from "react";

type CampaignWizardHeaderProps = {
  step: number;
  totalSteps: number;
  stepLabel: string;
};

export function CampaignWizardHeader({ step, totalSteps, stepLabel }: CampaignWizardHeaderProps) {
  return (
    <header className="w-full px-8 pt-8 pb-4 bg-white border-b border-gray-100 mb-2">
      <div className="flex flex-col gap-1">
        <span className="text-xs text-gray-500 font-semibold uppercase tracking-wide mb-1">
          Step {step} of {totalSteps}
        </span>
        <h1 className="text-2xl font-bold text-black mb-0">Create Campaign</h1>
        <span className="text-base text-gray-700 font-medium">{stepLabel}</span>
      </div>
    </header>
  );
}