import React from 'react';
import { Presence } from '@/data/initialModel';
import { MinusCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

type PresenceIndicatorProps = {
  presence: Presence;
  className?: string;
};

export function PresenceIndicator({ presence, className }: PresenceIndicatorProps) {
  const baseClasses = "w-3.5 h-3.5 rounded-full flex items-center justify-center border-2 border-white dark:border-gray-900";

  const presenceConfig = {
    'Available': {
      className: 'bg-green-500',
      icon: null,
    },
    'Busy': {
      className: 'bg-red-500',
      icon: null,
    },
    'Do not disturb': {
      className: 'bg-red-500',
      icon: <MinusCircle className="w-2.5 h-2.5 text-white" />,
    },
    'Appear offline': {
      className: 'bg-gray-400',
      icon: null,
    },
  };

  const config = presenceConfig[presence];

  return (
    <div className={cn(baseClasses, config.className, className)}>
      {config.icon}
    </div>
  );
}