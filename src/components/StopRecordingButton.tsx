import React from 'react';
import { useSessionRecording } from '@/context/SessionRecordingContext';
import { Button } from '@/components/ui/button';
import { Square } from 'lucide-react';

export function StopRecordingButton() {
  const { isRecording, isPlaying, stopRecording } = useSessionRecording();

  if (!isRecording || isPlaying) {
    return null;
  }

  return (
    <div className="fixed bottom-6 right-6 z-[1000] rr-ignore">
      <Button
        variant="destructive"
        className="rounded-full h-14 px-6 shadow-lg flex items-center justify-center gap-2"
        onClick={stopRecording}
        aria-label="Stop Recording"
      >
        <Square className="w-6 h-6 fill-white" />
        <span className="text-lg font-semibold">Stop Recording</span>
      </Button>
    </div>
  );
}