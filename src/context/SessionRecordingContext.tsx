import React, { createContext, useContext, useState, useRef, useCallback } from 'react';
import { record, pack } from 'rrweb';
import { eventWithTime } from '@rrweb/types';

type SessionRecordingContextType = {
  isRecording: boolean;
  startRecording: () => void;
  stopRecording: () => eventWithTime[];
  playRecording: (events: eventWithTime[]) => void;
  isPlaying: boolean;
  eventsToPlay: eventWithTime[];
  closePlayer: () => void;
};

const SessionRecordingContext = createContext<SessionRecordingContextType | undefined>(undefined);

export function SessionRecordingProvider({ children }: { children: React.ReactNode }) {
  const [isRecording, setIsRecording] = useState(false);
  const [events, setEvents] = useState<eventWithTime[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [eventsToPlay, setEventsToPlay] = useState<eventWithTime[]>([]);

  const stopFn = useRef<(() => void) | null>(null);

  const startRecording = useCallback(() => {
    setEvents([]);
    setIsRecording(true);
    stopFn.current = record({
      emit(event) {
        setEvents(prev => [...prev, event]);
      },
      packFn: pack,
    });
  }, []);

  const stopRecording = useCallback(() => {
    if (stopFn.current) {
      stopFn.current();
    }
    setIsRecording(false);
    return events;
  }, [events]);

  const playRecording = useCallback((eventsToPlay: eventWithTime[]) => {
    setEventsToPlay(eventsToPlay);
    setIsPlaying(true);
  }, []);

  const closePlayer = useCallback(() => {
    setIsPlaying(false);
    setEventsToPlay([]);
  }, []);

  return (
    <SessionRecordingContext.Provider value={{ isRecording, startRecording, stopRecording, playRecording, isPlaying, eventsToPlay, closePlayer }}>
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