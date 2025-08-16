import React, { createContext, useContext, useState, useRef, useCallback, useEffect } from 'react';
import { record } from 'rrweb';
import { eventWithTime } from '@rrweb/types';

export type RecordedSession = {
  id: string;
  events: eventWithTime[];
  startTime: number;
  endTime: number;
  audioBlob?: Blob | null;
};

type SessionRecordingContextType = {
  isRecording: boolean;
  startRecording: () => void;
  stopRecording: () => void;
  recordedSessions: RecordedSession[];
  playRecording: (session: RecordedSession) => void;
  isPlaying: boolean;
  sessionToPlay: RecordedSession | null;
  closePlayer: () => void;
  clearRecordings: () => void;
  isConfirmationModalOpen: boolean;
  setIsConfirmationModalOpen: (open: boolean) => void;
  confirmAndStartRecording: (audioStream?: MediaStream | null) => void;
  downloadAudio: (session: RecordedSession) => void;
};

const SessionRecordingContext = createContext<SessionRecordingContextType | undefined>(undefined);

export function SessionRecordingProvider({ children }: { children: React.ReactNode }) {
  const [isRecording, setIsRecording] = useState(false);
  const [events, setEvents] = useState<eventWithTime[]>([]);
  const startTimeRef = useRef<number>(0);
  const [recordedSessions, setRecordedSessions] = useState<RecordedSession[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sessionToPlay, setSessionToPlay] = useState<RecordedSession | null>(null);
  const [isConfirmationModalOpen, setIsConfirmationModalOpen] = useState(false);

  const stopFn = useRef<(() => void) | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const isStoppingRef = useRef(false);

  const confirmAndStartRecording = useCallback((audioStream: MediaStream | null = null) => {
    if (stopFn.current) {
      console.warn("Recording already in progress. Ignoring start request.");
      return;
    }

    setEvents([]);
    startTimeRef.current = Date.now();
    setIsRecording(true);

    if (audioStream) {
      audioChunksRef.current = [];
      mediaRecorderRef.current = new MediaRecorder(audioStream);
      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };
      mediaRecorderRef.current.start();
    }

    setTimeout(() => {
      if (!stopFn.current) {
        stopFn.current = record({
          emit(event) {
            setEvents(prev => [...prev, event]);
          },
          recordCanvas: true,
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

    const handleStop = (audioBlob: Blob | null) => {
      setIsRecording(false);
      setEvents(currentEvents => {
        if (currentEvents.length > 0) {
          const newSession: RecordedSession = {
            id: `session-${Date.now()}`,
            events: currentEvents,
            startTime: startTimeRef.current,
            endTime: Date.now(),
            audioBlob: audioBlob,
          };
          setRecordedSessions(prev => [newSession, ...prev]);
        }
        return [];
      });
      isStoppingRef.current = false;
    };

    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        handleStop(audioBlob);
        mediaRecorderRef.current = null;
        audioChunksRef.current = [];
      };
      mediaRecorderRef.current.stop();
    } else {
      handleStop(null);
    }
  }, []);
  
  useEffect(() => {
    return () => {
      if (stopFn.current) stopFn.current();
      if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
        mediaRecorderRef.current.stop();
      }
    };
  }, []);

  const playRecording = useCallback((session: RecordedSession) => {
    setSessionToPlay(session);
    setIsPlaying(true);
  }, []);

  const closePlayer = useCallback(() => {
    setIsPlaying(false);
    setSessionToPlay(null);
  }, []);

  const clearRecordings = useCallback(() => {
    setRecordedSessions([]);
  }, []);

  const downloadAudio = useCallback((session: RecordedSession) => {
    if (session.audioBlob) {
      const url = URL.createObjectURL(session.audioBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `session-audio-${session.id}.webm`;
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
        sessionToPlay,
        eventsToPlay: sessionToPlay?.events || [], // for compatibility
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