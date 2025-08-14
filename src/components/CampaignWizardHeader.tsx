import React from "react";

type CampaignWizardHeaderProps = {
  title: string;
  step?: number;
  totalSteps?: number;
  subtitle?: string;
};

export function CampaignWizardHeader({
  title,
  step,
  totalSteps,
  subtitle,
}: CampaignWizardHeaderProps) {
  return (
    <header className="w-full px-8 pt-8 pb-4 bg-white border-b border-gray-100">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-4">
          <h1 className="text-3xl font-bold text-black">{title}</h1>
          {step !== undefined && totalSteps !== undefined && (
            <span className="ml-2 px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-base font-semibold border border-gray-200">
              Step {step} of {totalSteps}
            </span>
          )}
        </div>
        {subtitle && (
          <div className="text-lg text-gray-700 mt-1">{subtitle}</div>
        )}
      </div>
    </header>
  );
}