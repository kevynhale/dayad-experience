import { RecordedSession } from '@/context/SessionRecordingContext';
import pako from 'pako';

export const downloadSession = (session: RecordedSession) => {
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