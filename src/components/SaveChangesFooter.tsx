import React from 'react';
import { Button } from '@/components/ui/button';

type SaveChangesFooterProps = {
  onSave: () => void;
  onDiscard: () => void;
};

export function SaveChangesFooter({ onSave, onDiscard }: SaveChangesFooterProps) {
  return (
    <div
      className="sticky bottom-0 left-0 right-0 w-full bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700"
      style={{
        borderRadius: 0,
        boxShadow: 'none',
        margin: 0,
        padding: 0,
        zIndex: 10,
      }}
    >
      <div className="flex justify-end items-center gap-2 px-8 py-4">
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
    </div>
  );
}