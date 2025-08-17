import React from 'react';
import { Button } from '@/components/ui/button';

type SaveChangesFooterProps = {
  onSave: () => void;
  onDiscard: () => void;
};

/**
 * This footer is fixed to the bottom of the browser window,
 * spans only the main content column (third column),
 * and is flush (no shadow, no border-radius).
 * 
 * Adjust the left offset and width as needed for your layout.
 * Here, we assume:
 * - SideNav: 64px
 * - TertiaryNav: 220px
 * - Main content: rest of the width
 */
export function SaveChangesFooter({ onSave, onDiscard }: SaveChangesFooterProps) {
  // Adjust these values to match your actual layout
  const sideNavWidth = 64;
  const tertiaryNavWidth = 220;
  const leftOffset = sideNavWidth + tertiaryNavWidth;

  return (
    <div
      className="fixed bottom-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700"
      style={{
        left: leftOffset,
        right: 0,
        width: `calc(100vw - ${leftOffset}px)`,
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