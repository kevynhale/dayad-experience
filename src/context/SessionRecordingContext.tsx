import React, { createContext, useContext, useState, useRef, useCallback, useEffect } from 'react';
import { record } from 'rrweb';
import { eventWithTime } from '@rrweb/types';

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

  useEffect(() => {
    if (isRecording) {
      // Use a timeout to ensure the DOM has updated before starting to record.
      // This helps rrweb correctly identify elements with the 'rr-ignore' class.
      const timerId = setTimeout(() => {
        if (!isRecording) return; // Check if still recording
        stopFn.current = record({
          emit(event) {
            setEvents(prev => [...prev, event]);
          },
          recordCanvas: true,
          ...(audioStreamRef.current && { mediaStream: audioStreamRef.current }),
          ignoreClass: 'rr-ignore',
        });
      }, 50); // A small delay is safer than 0

      return () => {
        clearTimeout(timerId);
        if (stopFn.current) {
          stopFn.current();
          stopFn.current = null;
        }
        if (audioStreamRef.current) {
          audioStreamRef.current.getTracks().forEach(track => track.stop());
          audioStreamRef.current = null;
        }
      };
    }
  }, [isRecording]);

  const confirmAndStartRecording = useCallback((audioStream: MediaStream | null = null) => {
    setEvents([]);
    startTimeRef.current = Date.now();
    audioStreamRef.current = audioStream;
    setIsRecording(true);
  }, []);

  const startRecording = useCallback(() => {
    setIsConfirmationModalOpen(true);
  }, []);

  const stopRecording = useCallback(() => {
    if (isStoppingRef.current) return;
    isStoppingRef.current = true;

    setIsRecording(false); // This will trigger the useEffect cleanup

    // The setEvents call needs to be in a timeout to ensure it runs after the final events are emitted.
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
        return []; // Reset events
      });
      isStoppingRef.current = false;
    }, 100); // A small delay to collect final events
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