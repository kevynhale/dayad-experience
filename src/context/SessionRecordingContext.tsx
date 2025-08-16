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

type RecordingState = 'idle' | 'setup' | 'countdown' | 'recording' | 'complete';

type SessionRecordingContextType = {
  recordingState: RecordingState;
  isRecording: boolean;
  startRecording: () => void;
  stopRecording: () => void;
  cancelRecording: () => void;
  startCountdown: () => void;
  startActualRecording: (audioStream?: MediaStream | null) => void;
  closeRecordingUI: () => void;
  recordedSessions: RecordedSession[];
  playRecording: (session: RecordedSession) => void;
  isPlaying: boolean;
  sessionToPlay: RecordedSession | null;
  closePlayer: () => void;
  clearRecordings: () => void;
  lastRecordedSession: RecordedSession | null;
  clearLastRecordedSession: () => void;
  timer: number;
};

const SessionRecordingContext = createContext<SessionRecordingContextType | undefined>(undefined);

export function SessionRecordingProvider({ children }: { children: React.ReactNode }) {
  const [recordingState, setRecordingState] = useState<RecordingState>('idle');
  const [timer, setTimer] = useState(0);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const eventsRef = useRef<eventWithTime[]>([]);
  const startTimeRef = useRef<number>(0);
  const [recordedSessions, setRecordedSessions] = useState<RecordedSession[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sessionToPlay, setSessionToPlay] = useState<RecordedSession | null>(null);
  const [lastRecordedSession, setLastRecordedSession] = useState<RecordedSession | null>(null);
  const stopFn = useRef<(() => void) | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const isStoppingRef = useRef(false);

  const startTimer = useCallback(() => {
    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    setTimer(0);
    timerIntervalRef.current = setInterval(() => {
      setTimer(prev => prev + 1);
    }, 1000);
  }, []);

  const stopTimer = useCallback(() => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
  }, []);

  const startRecording = useCallback(() => {
    setRecordingState('setup');
  }, []);

  const startCountdown = useCallback(() => {
    setRecordingState('countdown');
  }, []);

  const startActualRecording = useCallback((audioStream: MediaStream | null = null) => {
    if (stopFn.current) {
      console.warn("Recording already in progress. Ignoring start request.");
      return;
    }
    eventsRef.current = [];
    startTimeRef.current = Date.now();
    setRecordingState('recording');
    startTimer();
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
  }, [startTimer]);

  const stopRecording = useCallback(() => {
    if (!stopFn.current || isStoppingRef.current) {
      return;
    }
    isStoppingRef.current = true;
    stopTimer();
    stopFn.current();
    stopFn.current = null;
    const handleStop = (audioBlob: Blob | null) => {
      setRecordingState('complete');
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
  }, [stopTimer]);

  const cancelRecording = useCallback(() => {
    if (stopFn.current) {
      stopFn.current();
      stopFn.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current = null;
    }
    stopTimer();
    setRecordingState('idle');
    eventsRef.current = [];
    audioChunksRef.current = [];
    isStoppingRef.current = false;
  }, [stopTimer]);

  const closeRecordingUI = useCallback(() => {
    setRecordingState('idle');
    setLastRecordedSession(null);
  }, []);

  useEffect(() => {
    return () => {
      if (stopFn.current) stopFn.current();
      if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
        mediaRecorderRef.current.stop();
      }
      stopTimer();
    };
  }, [stopTimer]);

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
      recordingState,
      isRecording: recordingState === 'recording',
      startRecording,
      stopRecording,
      cancelRecording,
      startCountdown,
      startActualRecording,
      closeRecordingUI,
      recordedSessions,
      playRecording,
      isPlaying,
      sessionToPlay,
      closePlayer,
      clearRecordings,
      lastRecordedSession,
      clearLastRecordedSession,
      timer,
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