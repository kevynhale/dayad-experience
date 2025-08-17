import React from 'react';
import { Button } from '@/components/ui/button';
import { SIDENAV_WIDTH, TERTIARYNAV_WIDTH } from '@/components/ui/footerOffsets';

type SaveChangesFooterProps = {
  onSave: () => void;
  onDiscard: () => void;
  showTertiary?: boolean; // If tertiary nav is present
};

/**
 * This footer is fixed to the bottom of the browser window,
 * sits flush to the tertiary nav if present, otherwise to the side nav.
 */
export function SaveChangesFooter({ onSave, onDiscard, showTertiary = true }: SaveChangesFooterProps) {
  const leftOffset = SIDENAV_WIDTH + (showTertiary ? TERTIARYNAV_WIDTH : 0);

  return (
    <div
      className="fixed bottom-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700"
      style={{
        left: `calc(${leftOffset}px + 2rem)`,
        right: '2rem',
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