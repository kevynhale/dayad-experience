import React from 'react';
import { useSessionRecording } from '@/context/SessionRecordingContext';
import { Button } from '@/components/ui/button';
import { Square } from 'lucide-react';

export function StopRecordingButton() {
  const { isRecording, isPlaying, stopRecording, isConfirmationModalOpen } = useSessionRecording();

  // Render the button as soon as the confirmation modal opens, but keep it invisible.
  // It becomes visible only when recording is active.
  // This ensures it's in the DOM with rr-ignore before rrweb starts recording.
  if ((!isConfirmationModalOpen && !isRecording) || isPlaying) {
    return null;
  }

  const isVisible = isRecording;

  return (
    <Button
      variant="destructive"
      className={`fixed bottom-6 right-6 z-[998] rr-ignore rounded-full h-14 px-6 shadow-lg flex items-center justify-center gap-2 transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      onClick={stopRecording}
      aria-label="Stop Recording"
      tabIndex={isVisible ? 0 : -1}
    >
      <Square className="w-6 h-6 fill-white" />
      <span className="text-lg font-semibold">Stop Recording</span>
    </Button>
  );
}