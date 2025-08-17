import React from 'react';
import { Button } from '@/components/ui/button';

type SaveChangesFooterProps = {
  onSave: () => void;
  onDiscard: () => void;
};

export function SaveChangesFooter({ onSave, onDiscard }: SaveChangesFooterProps) {
  return (
    <div
      className="fixed z-[100] shadow-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-xl"
      style={{
        bottom: 32,
        right: 32,
        maxWidth: 420,
        minWidth: 320,
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        gap: '0.75rem',
      }}
    >
      <Button
        variant="outline"
        onClick={onDiscard}
        className="text-blue-700 border-blue-200 hover:bg-blue-50 hover:text-blue-700 dark:text-blue-400 dark:border-blue-800 dark:hover:bg-blue-900/50 dark:hover:text-blue-300"
      >
        Discard
      </Button>
      <Button
        onClick={onSave}
        className="bg-black text-white hover:bg-gray-800 dark:bg-blue-600 dark:hover:bg-blue-700"
      >
        Save
      </Button>
    </div>
  );
}