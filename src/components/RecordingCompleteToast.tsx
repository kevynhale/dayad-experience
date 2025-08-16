import React, { useEffect } from 'react';
import { useSessionRecording } from '@/context/SessionRecordingContext';
import { Button } from '@/components/ui/button';
import { Play, Download as DownloadIcon, X } from 'lucide-react';
import { downloadSession } from '@/lib/sessionUtils';

export function RecordingCompleteToast() {
  const { lastRecordedSession, playRecording, clearLastRecordedSession } = useSessionRecording();

  useEffect(() => {
    if (lastRecordedSession) {
      const timer = setTimeout(() => {
        clearLastRecordedSession();
      }, 10000); // 10 seconds

      return () => clearTimeout(timer);
    }
  }, [lastRecordedSession, clearLastRecordedSession]);

  if (!lastRecordedSession) {
    return null;
  }

  const handleReplay = () => {
    playRecording(lastRecordedSession);
    clearLastRecordedSession();
  };

  const handleDownload = () => {
    downloadSession(lastRecordedSession);
    clearLastRecordedSession();
  };

  return (
    <div className="fixed bottom-6 right-6 z-[999] bg-white rounded-lg shadow-2xl border border-gray-200 p-4 w-full max-w-sm">
      <div className="flex items-start">
        <div className="flex-1">
          <h3 className="font-semibold">Recording Complete</h3>
          <p className="text-sm text-gray-600">Your session has been saved.</p>
          <div className="flex items-center gap-2 mt-3">
            <Button size="sm" onClick={handleReplay}>
              <Play className="w-4 h-4 mr-2" />
              Replay
            </Button>
            <Button size="sm" variant="outline" onClick={handleDownload}>
              <DownloadIcon className="w-4 h-4 mr-2" />
              Download
            </Button>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="w-7 h-7 -mr-2 -mt-2" onClick={clearLastRecordedSession}>
          <X className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}