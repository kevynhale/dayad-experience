import React from 'react';
import { Presence } from '@/data/initialModel';
import { MinusCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

type PresenceIndicatorProps = {
  presence?: Presence;
  className?: string;
};

export function PresenceIndicator({ presence, className }: PresenceIndicatorProps) {
  if (!presence) {
    return null;
  }

  const baseClasses = "w-2.5 h-2.5 rounded-full flex items-center justify-center border-2 border-white";

  const presenceClasses: Record<Presence, string> = {
    'Available': 'bg-green-500',
    'Busy': 'bg-red-500',
    'Do not disturb': 'bg-red-500',
    'Appear offline': 'bg-gray-400 border-gray-100',
  };

  return (
    <div className={cn(baseClasses, presenceClasses[presence], className)}>
      {presence === 'Do not disturb' && (
        <MinusCircle className="w-1.5 h-1.5 text-white" />
      )}
    </div>
  );
}