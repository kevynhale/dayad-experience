import React, { createContext, useContext, useState, useRef, useCallback, useEffect } from 'react';
import { record } from 'rrweb';
import { eventWithTime } from '@rrweb/types';

export type RecordedSession = {
  id: string;
  events: eventWithTime[];
  startTime: number;
  endTime: number;
  audioDataUrl?: string | null;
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
  lastRecordedSession: RecordedSession | null;
  clearLastRecordedSession: () => void;
};

const SessionRecordingContext = createContext<SessionRecordingContextType | undefined>(undefined);

export function SessionRecordingProvider({ children }: { children: React.ReactNode }) {
  const [isRecording, setIsRecording] = useState(false);
  const eventsRef = useRef<eventWithTime[]>([]);
  const startTimeRef = useRef<number>(0);
  const [recordedSessions, setRecordedSessions] = useState<RecordedSession[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sessionToPlay, setSessionToPlay] = useState<RecordedSession | null>(null);
  const [isConfirmationModalOpen, setIsConfirmationModalOpen] = useState(false);
  const [lastRecordedSession, setLastRecordedSession] = useState<RecordedSession | null>(null);

  const stopFn = useRef<(() => void) | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const isStoppingRef = useRef(false);

  const confirmAndStartRecording = useCallback((audioStream: MediaStream | null = null) => {
    if (stopFn.current) {
      console.warn("Recording already in progress. Ignoring start request.");
      return;
    }

    eventsRef.current = [];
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
            eventsRef.current.push(event);
          },
          recordCanvas: true,
          blockClass: 'rr-block',
          ignoreClass: 'rr-ignore session-stop-recording',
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

      const saveSession = (audioDataUrl: string | null) => {
        if (eventsRef.current.length > 0) {
          const newSession: RecordedSession = {
            id: `session-${Date.now()}`,
            events: eventsRef.current,
            startTime: startTimeRef.current,
            endTime: Date.now(),
            audioDataUrl: audioDataUrl,
          };
          setRecordedSessions(prev => [newSession, ...prev]);
          setLastRecordedSession(newSession);
        }
        eventsRef.current = [];
        isStoppingRef.current = false;
      };

      if (audioBlob) {
        const reader = new FileReader();
        reader.onload = (e) => {
          saveSession(e.target?.result as string);
        };
        reader.readAsDataURL(audioBlob);
      } else {
        saveSession(null);
      }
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
    setRecordedSessions(prev => {
      if (prev.find(s => s.id === session.id)) {
        return prev;
      }
      return [session, ...prev];
    });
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

  const clearLastRecordedSession = useCallback(() => {
    setLastRecordedSession(null);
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
        closePlayer, 
        clearRecordings,
        isConfirmationModalOpen,
        setIsConfirmationModalOpen,
        confirmAndStartRecording,
        lastRecordedSession,
        clearLastRecordedSession,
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