import React, { createContext, useContext, useState, useRef, useCallback } from 'react';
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
};

const SessionRecordingContext = createContext<SessionRecordingContextType | undefined>(undefined);

export function SessionRecordingProvider({ children }: { children: React.ReactNode }) {
  const [isRecording, setIsRecording] = useState(false);
  const [events, setEvents] = useState<eventWithTime[]>([]);
  const [startTime, setStartTime] = useState<number>(0);
  const [recordedSessions, setRecordedSessions] = useState<RecordedSession[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [eventsToPlay, setEventsToPlay] = useState<eventWithTime[]>([]);

  const stopFn = useRef<(() => void) | null>(null);

  const startRecording = useCallback(() => {
    setEvents([]);
    setStartTime(Date.now());
    setIsRecording(true);
    stopFn.current = record({
      emit(event) {
        setEvents(prev => [...prev, event]);
      },
      // Ensure data is not compressed
      packFn: (event) => JSON.stringify(event),
      unpackFn: (data) => JSON.parse(data as string),
    });
  }, []);

  const stopRecording = useCallback(() => {
    if (stopFn.current) {
      stopFn.current();
    }
    setIsRecording(false);
    
    const newSession: RecordedSession = {
      id: `session-${Date.now()}`,
      events,
      startTime,
      endTime: Date.now(),
    };
    setRecordedSessions(prev => [newSession, ...prev]);
    setEvents([]);
  }, [events, startTime]);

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
    <SessionRecordingContext.Provider value={{ isRecording, startRecording, stopRecording, recordedSessions, playRecording, isPlaying, eventsToPlay, closePlayer, clearRecordings }}>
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