import React, { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Play, Download as DownloadIcon, Trash2 } from 'lucide-react';
import { useSessionRecording, RecordedSession } from '@/context/SessionRecordingContext';
import { showSuccess, showError } from '@/utils/toast';
import pako from 'pako';
import { useNavigate } from 'react-router-dom';
import { CreatePrototypeModal } from './CreatePrototypeModal';

function SessionListItem({ session, onPlay, onDownload }: { session: RecordedSession; onPlay: () => void; onDownload: () => void; }) {
  const duration = (session.endTime - session.startTime) / 1000;
  const formattedDuration = new Date(duration * 1000).toISOString().slice(14, 19);
  const formattedStartTime = new Date(session.startTime).toLocaleString();
  const hasAudio = !!session.audioDataUrl;

  return (
    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
      <div className="flex items-center gap-4">
        <div className="w-24 h-16 bg-gray-200 rounded flex items-center justify-center">
          <Play className="w-8 h-8 text-gray-400" />
        </div>
        <div>
          <p className="font-semibold flex items-center gap-2">
            Session Recording
            {hasAudio && <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">Audio</span>}
          </p>
          <p className="text-sm text-gray-500">Started: {formattedStartTime}</p>
          <p className="text-sm text-gray-500">Duration: {formattedDuration}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={onPlay}>
          <Play className="w-4 h-4 mr-2" />
          Replay
        </Button>
        <Button variant="outline" size="sm" onClick={onDownload}>
          <DownloadIcon className="w-4 h-4 mr-2" />
          Download
        </Button>
      </div>
    </div>
  );
}

export function PrototypeReplayStep() {
  const { isRecording, startRecording, stopRecording, playRecording, recordedSessions, clearRecordings } = useSessionRecording();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const [isCreatePrototypeModalOpen, setIsCreatePrototypeModalOpen] = useState(false);

  const handleDownload = (session: RecordedSession) => {
    if (!session) return;
    const compressedEvents = pako.deflate(JSON.stringify(session.events));
    const downloadableSession = {
      id: session.id,
      startTime: session.startTime,
      endTime: session.endTime,
      audioDataUrl: session.audioDataUrl,
      compressedEvents: Array.from(compressedEvents),
    };
    const json = JSON.stringify(downloadableSession);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `session-${session.id}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result;
        if (typeof content === 'string') {
          const uploadedData = JSON.parse(content);
          let events;
          if (uploadedData.compressedEvents) {
            const compressedArray = new Uint8Array(uploadedData.compressedEvents);
            const decompressedString = pako.inflate(compressedArray, { to: 'string' });
            events = JSON.parse(decompressedString);
          } else {
            events = uploadedData.events;
          }
          if (!events) throw new Error("No session events found in the file.");
          const session: RecordedSession = {
            id: uploadedData.id || `uploaded-session-${Date.now()}`,
            startTime: uploadedData.startTime,
            endTime: uploadedData.endTime,
            audioDataUrl: uploadedData.audioDataUrl,
            events: events,
          };
          playRecording(session);
          showSuccess('Session playback started.');
        }
      } catch (error) {
        showError("Failed to load session file. It may be corrupted.");
      }
    };
    reader.readAsText(file);
  };

  const handleStartRecording = () => {
    navigate(-1);
    setTimeout(() => startRecording(), 100);
  };

  return (
    <div className="p-8">
      <CreatePrototypeModal open={isCreatePrototypeModalOpen} onOpenChange={setIsCreatePrototypeModalOpen} />
      <h2 className="text-xl font-semibold mb-2">Prototype & Replay</h2>
      <p className="text-gray-600 mb-6">
        Record user sessions to capture interactions for analysis, or upload and replay existing sessions for debugging and demos.
      </p>
      <div className="p-4 border border-gray-200 rounded-lg mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-medium">Create a prototype</h3>
            <p className="text-sm text-gray-500">Use our AI-powered wizard to design and spec out a new prototype.</p>
          </div>
          <Button onClick={() => setIsCreatePrototypeModalOpen(true)}>Start Wizard</Button>
        </div>
      </div>
      <div className="p-4 border border-gray-200 rounded-lg">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-medium">Record & Playback</h3>
            <p className="text-sm text-gray-500">Capture user interactions and replay them for debugging or demos.</p>
          </div>
          <div className="flex items-center gap-2">
            {isRecording ? (
              <Button onClick={stopRecording} variant="destructive">Stop Session</Button>
            ) : (
              <Button onClick={handleStartRecording}>Start Session</Button>
            )}
            <Button onClick={() => fileInputRef.current?.click()} variant="outline">Upload & Replay</Button>
            <input type="file" ref={fileInputRef} onChange={handleUpload} accept=".json" className="hidden" />
          </div>
        </div>
        {isRecording && <p className="text-sm text-green-600 mt-2">Recording in progress...</p>}
      </div>
      {recordedSessions.length > 0 && (
        <div className="mt-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-medium">Recorded Sessions</h3>
            <Button variant="ghost" size="sm" onClick={clearRecordings}>
              <Trash2 className="w-4 h-4 mr-2" />
              Clear All
            </Button>
          </div>
          <div className="space-y-3">
            {recordedSessions.map(session => (
              <SessionListItem
                key={session.id}
                session={session}
                onPlay={() => playRecording(session)}
                onDownload={() => handleDownload(session)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}