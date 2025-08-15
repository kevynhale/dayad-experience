import React from 'react';
import { Button } from '@/components/ui/button';

type SaveChangesFooterProps = {
  onSave: () => void;
  onDiscard: () => void;
};

export function SaveChangesFooter({ onSave, onDiscard }: SaveChangesFooterProps) {
  return (
    <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-10">
      <div className="p-4 max-w-7xl mx-auto flex justify-end items-center gap-4 px-8">
        <p className="text-sm text-gray-600 mr-4">You have unsaved changes.</p>
        <Button variant="outline" onClick={onDiscard}>
          Discard
        </Button>
        <Button onClick={onSave}>
          Save
        </Button>
      </div>
    </div>
  );
}