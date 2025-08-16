import React, { createContext, useContext, useState, useRef, useCallback, useEffect } from 'react';
import { record } from 'rrweb';
import { eventWithTime } from '@rrweb/types';
import rrwebAudioPlugin from '@rrweb/plugin-audio';

export type RecordedSession = {
  id: string;
  events: eventWithTime[];
  startTime: number;
  endTime: number;
};

type SessionRecordingContextType = {
  isRecording: boolean;
  startRecording: () => void;
  stopRecording: () => void;
  recordedSessions: RecordedSession[];
  playRecording: (events: eventWithTime[]) => void;
  isPlaying: boolean;
  eventsToPlay: eventWithTime[];
  closePlayer: () => void;
  clearRecordings: () => void;
  isConfirmationModalOpen: boolean;
  setIsConfirmationModalOpen: (open: boolean) => void;
  confirmAndStartRecording: (audioStream?: MediaStream | null) => void;
  downloadAudio: (events: eventWithTime[]) => void;
};

const SessionRecordingContext = createContext<SessionRecordingContextType | undefined>(undefined);

export function SessionRecordingProvider({ children }: { children: React.ReactNode }) {
  const [isRecording, setIsRecording] = useState(false);
  const [events, setEvents] = useState<eventWithTime[]>([]);
  const startTimeRef = useRef<number>(0);
  const [recordedSessions, setRecordedSessions] = useState<RecordedSession[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [eventsToPlay, setEventsToPlay] = useState<eventWithTime[]>([]);
  const audioStreamRef = useRef<MediaStream | null>(null);
  const [isConfirmationModalOpen, setIsConfirmationModalOpen] = useState(false);

  const stopFn = useRef<(() => void) | null>(null);
  const isStoppingRef = useRef(false);

  const confirmAndStartRecording = useCallback((audioStream: MediaStream | null = null) => {
    if (stopFn.current) {
      console.warn("Recording already in progress. Ignoring start request.");
      return;
    }

    setEvents([]);
    startTimeRef.current = Date.now();
    audioStreamRef.current = audioStream;
    setIsRecording(true);

    setTimeout(() => {
      if (!stopFn.current) {
        stopFn.current = record({
          emit(event) {
            setEvents(prev => [...prev, event]);
          },
          recordCanvas: true,
          plugins: audioStream ? [rrwebAudioPlugin()] : [],
          ignoreClass: 'rr-ignore',
        });
      }
    }, 50);
  }, []);

  const startRecording = useCallback(() => {
    setIsConfirmationModalOpen(true);
  }, []);

  const stopRecording = useCallback(() => {
    if (!stopFn.current || isStoppingRef.current) {
      return;
    }
    isStoppingRef.current = true;

    stopFn.current();
    stopFn.current = null;

    if (audioStreamRef.current) {
      audioStreamRef.current.getTracks().forEach(track => track.stop());
      audioStreamRef.current = null;
    }

    setIsRecording(false);

    setTimeout(() => {
      setEvents(currentEvents => {
        if (currentEvents.length > 0) {
          const newSession: RecordedSession = {
            id: `session-${Date.now()}`,
            events: currentEvents,
            startTime: startTimeRef.current,
            endTime: Date.now(),
          };
          setRecordedSessions(prev => [newSession, ...prev]);
        }
        return [];
      });
      isStoppingRef.current = false;
    }, 100);
  }, []);
  
  useEffect(() => {
    return () => {
      if (stopFn.current) {
        stopFn.current();
        stopFn.current = null;
      }
      if (audioStreamRef.current) {
        audioStreamRef.current.getTracks().forEach(track => track.stop());
        audioStreamRef.current = null;
      }
    };
  }, []);

  const playRecording = useCallback((eventsToPlay: eventWithTime[]) => {
    setEventsToPlay(eventsToPlay);
    setIsPlaying(true);
  }, []);

  const closePlayer = useCallback(() => {
    setIsPlaying(false);
    setEventsToPlay([]);
  }, []);

  const clearRecordings = useCallback(() => {
    setRecordedSessions([]);
  }, []);

  const downloadAudio = useCallback((events: eventWithTime[]) => {
    const audioChunks: BlobPart[] = [];
    let audioMimeType = 'audio/webm'; // Default

    for (const event of events) {
      if (event.type === 50 /* rrweb plugin event */ && event.data.plugin === 'rrweb/audio') {
        const audioData = event.data.payload as any;
        if (audioData.type === 'chunk') {
          audioChunks.push(new Blob([new Uint8Array(audioData.data)]));
        } else if (audioData.type === 'meta') {
          audioMimeType = audioData.mimeType;
        }
      }
    }

    if (audioChunks.length > 0) {
      const audioBlob = new Blob(audioChunks, { type: audioMimeType });
      const url = URL.createObjectURL(audioBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `session-audio-${Date.now()}.webm`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } else {
      alert("No audio found in this recording.");
    }
  }, []);

  return (
    <SessionRecordingContext.Provider value={{ 
        isRecording, 
        startRecording, 
        stopRecording, 
        recordedSessions, 
        playRecording, 
        isPlaying, 
        eventsToPlay, 
        closePlayer, 
        clearRecordings,
        isConfirmationModalOpen,
        setIsConfirmationModalOpen,
        confirmAndStartRecording,
        downloadAudio,
    }}>
      {children}
    </SessionRecordingContext.Provider>
  );
}

export function useSessionRecording() {
  const context = useContext(SessionRecordingContext);
  if (context === undefined) {
    throw new Error("useSessionRecording must be used within a SessionRecordingProvider");
  }
  return context;
}