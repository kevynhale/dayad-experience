import React from 'react';
import { Button } from '@/components/ui/button';

type SaveChangesFooterProps = {
  onSave: () => void;
  onDiscard: () => void;
};

export function SaveChangesFooter({ onSave, onDiscard }: SaveChangesFooterProps) {
  return (
    <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-10">
      <div className="p-4 max-w-7xl mx-auto flex justify-end items-center gap-2 px-8">
        <Button 
          variant="outline" 
          onClick={onDiscard}
          className="text-blue-700 border-blue-200 hover:bg-blue-50 hover:text-blue-700"
        >
          Discard
        </Button>
        <Button 
          onClick={onSave}
          className="bg-black text-white hover:bg-gray-800"
        >
          Save
        </Button>
      </div>
    </div>
  );
}