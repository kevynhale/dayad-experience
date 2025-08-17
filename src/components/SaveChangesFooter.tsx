import React from 'react';
import { Button } from '@/components/ui/button';

type SaveChangesFooterProps = {
  onSave: () => void;
  onDiscard: () => void;
  leftOffset?: number; // Optional: allow custom offset if needed
};

/**
 * Admin SaveChangesFooter: fixed to the bottom, flush to the left of the SideNav (default 64px).
 * Not used in workspace.
 */
export function SaveChangesFooter({ onSave, onDiscard, leftOffset = 64 }: SaveChangesFooterProps) {
  return (
    <div
      className="fixed bottom-0 bg-white border-t border-gray-200"
      style={{
        left: leftOffset,
        right: 0,
        width: "auto",
        borderRadius: 0,
        boxShadow: 'none',
        margin: 0,
        padding: 0,
        zIndex: 110,
      }}
    >
      <div className="flex justify-end items-center gap-2 px-8 py-4">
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