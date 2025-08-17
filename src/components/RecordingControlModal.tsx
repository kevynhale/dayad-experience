import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Mic, Volume2, CheckCircle, Square, Play, Download as DownloadIcon, X } from 'lucide-react';
import { useSessionRecording } from '@/context/SessionRecordingContext';
import { downloadSession } from '@/lib/sessionUtils';

function formatTime(seconds: number) {
  const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
  const secs = (seconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

export function RecordingControlModal() {
  const {
    recordingState,
    cancelRecording,
    startCountdown,
    startActualRecording,
    stopRecording,
    lastRecordedSession,
    playRecording,
    closeRecordingUI,
    timer,
  } = useSessionRecording();

  const [audioEnabled, setAudioEnabled] = useState(true);
  const [permissionGranted, setPermissionGranted] = useState<boolean | null>(null);
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [selectedDevice, setSelectedDevice] = useState<string>('');
  const [countdown, setCountdown] = useState<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [isTestingAudio, setIsTestingAudio] = useState(false);
  const [testResult, setTestResult] = useState<'success' | 'no_signal' | null>(null);
  const animationFrameId = useRef<number>();
  const audioContextRef = useRef<AudioContext | null>(null);

  // Manual audio test: only run when user presses the button
  const runAudioTest = useCallback(() => {
    if (!streamRef.current || isTestingAudio) return;
    setIsTestingAudio(true);
    setTestResult(null);

    if (audioContextRef.current) {
      audioContextRef.current.close();
    }
    const audioContext = new AudioContext();
    audioContextRef.current = audioContext;

    audioContext.resume().then(() => {
      const analyser = audioContext.createAnalyser();
      const source = audioContext.createMediaStreamSource(streamRef.current!);
      source.connect(analyser);
      analyser.fftSize = 32;
      const dataArray = new Uint8Array(analyser.frequencyBinCount);

      let signalDetected = false;
      const testStartTime = Date.now();

      const checkSignal = () => {
        analyser.getByteFrequencyData(dataArray);
        const sum = dataArray.reduce((a, b) => a + b, 0);

        if (sum > 10) {
          signalDetected = true;
        }

        if (Date.now() - testStartTime > 3000) {
          setTestResult(signalDetected ? 'success' : 'no_signal');
          setIsTestingAudio(false);
          if (animationFrameId.current) {
            cancelAnimationFrame(animationFrameId.current);
          }
          return;
        }
        animationFrameId.current = requestAnimationFrame(checkSignal);
      };
      checkSignal();
    });
  }, [isTestingAudio]);

  useEffect(() => {
    if (recordingState === 'setup' && audioEnabled) {
      const getAudioPermission = async () => {
        try {
          if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
          }
          const stream = await navigator.mediaDevices.getUserMedia({ audio: { deviceId: selectedDevice || undefined } });
          streamRef.current = stream;
          setPermissionGranted(true);
          const audioDevices = (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === 'audioinput');
          setDevices(audioDevices);
          if (audioDevices.length > 0 && !selectedDevice) {
            setSelectedDevice(audioDevices[0].deviceId);
          }
        } catch (err) {
          setPermissionGranted(false);
          setAudioEnabled(false);
        }
      };
      getAudioPermission();
    } else if (!audioEnabled && streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
      setPermissionGranted(null);
    }
  }, [recordingState, audioEnabled, selectedDevice]);

  // Remove automatic test on permission granted
  // Only run test when user presses the button

  useEffect(() => {
    if (recordingState === 'countdown') {
      setCountdown(3);
      const timer = setInterval(() => {
        setCountdown(c => {
          if (c === null || c <= 1) {
            clearInterval(timer);
            startActualRecording(audioEnabled ? streamRef.current : null);
            streamRef.current = null;
            setCountdown(null);
            return null;
          }
          return c - 1;
        });
      }, 1000);
    }
  }, [recordingState, audioEnabled, startActualRecording]);

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  const handleCancel = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    cancelRecording();
    setAudioEnabled(true);
    setPermissionGranted(null);
    setCountdown(null);
    setIsTestingAudio(false);
    setTestResult(null);
  };

  const isReadyDisabled = audioEnabled && testResult !== 'success';

  const renderContent = () => {
    switch (recordingState) {
      case 'setup':
        return (
          <>
            <DialogHeader><DialogTitle>Ready to Record?</DialogTitle></DialogHeader>
            <div className="py-4 space-y-6">
              <p>You are about to start a new session recording. Please share your thoughts out loud as you navigate.</p>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <label htmlFor="audio-toggle" className="font-medium">Enable audio recording</label>
                <Switch id="audio-toggle" checked={audioEnabled} onCheckedChange={setAudioEnabled} />
              </div>
              {audioEnabled && (
                <div className="p-3 border border-gray-200 rounded-lg space-y-3">
                  {permissionGranted === true && (
                    <>
                      <p className="text-sm text-gray-600">Your feedback is valuable. Please speak clearly.</p>
                      <div>
                        <label className="text-xs font-medium text-gray-500">Audio Input</label>
                        <Select value={selectedDevice} onValueChange={setSelectedDevice}>
                          <SelectTrigger><SelectValue placeholder="Select an input device" /></SelectTrigger>
                          <SelectContent>
                            {devices.map(d => <SelectItem key={d.deviceId} value={d.deviceId}>{d.label || `Mic ${devices.indexOf(d) + 1}`}</SelectItem>)}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="flex items-center justify-center p-2 bg-gray-50 rounded-md">
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full"
                          onClick={runAudioTest}
                          disabled={isTestingAudio}
                        >
                          {isTestingAudio ? <><Mic className="w-4 h-4 mr-2 animate-pulse text-blue-600" />Listening...</> : 
                           testResult === 'success' ? <><CheckCircle className="w-4 h-4 mr-2 text-green-600" />Test Successful!</> : 
                           <><Volume2 className="w-4 h-4 mr-2" />Test Audio</>}
                        </Button>
                      </div>
                      {testResult === 'no_signal' && <p className="text-xs text-red-600 text-center">No audio detected. Please check your microphone.</p>}
                    </>
                  )}
                  {permissionGranted === false && <p className="text-sm text-red-600">Microphone access denied.</p>}
                  {permissionGranted === null && <p className="text-sm text-gray-600">Requesting microphone permission...</p>}
                </div>
              )}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={handleCancel}>Cancel</Button>
              <Button onClick={startCountdown} disabled={isReadyDisabled}>Start Recording</Button>
            </DialogFooter>
          </>
        );
      case 'countdown':
        return <div className="flex items-center justify-center h-48 text-8xl font-bold">{countdown}</div>;
      case 'recording':
        return (
          <div className="flex flex-col items-center justify-center h-48 space-y-4">
            <div className="flex items-center text-lg font-semibold">
              <span className="w-3 h-3 bg-red-500 rounded-full mr-2 animate-pulse"></span>
              Recording...
            </div>
            <div className="text-5xl font-mono font-bold">{formatTime(timer)}</div>
            <Button variant="destructive" onClick={stopRecording}>
              <Square className="w-4 h-4 mr-2 fill-white" />
              Stop Recording
            </Button>
          </div>
        );
      case 'complete':
        return (
          <>
            <DialogHeader>
              <DialogTitle>Recording Complete</DialogTitle>
              <button onClick={closeRecordingUI} className="absolute top-4 right-4 p-1 rounded-full hover:bg-gray-100">
                <X className="w-4 h-4" />
              </button>
            </DialogHeader>
            <div className="py-4">
              <p>Your session has been saved and is ready for review.</p>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => playRecording(lastRecordedSession!)}>
                <Play className="w-4 h-4 mr-2" />
                Replay
              </Button>
              <Button onClick={() => downloadSession(lastRecordedSession!)}>
                <DownloadIcon className="w-4 h-4 mr-2" />
                Download
              </Button>
            </DialogFooter>
          </>
        );
      default:
        return null;
    }
  };

  if (recordingState === 'idle') return null;

  return (
    <Dialog open={true} onOpenChange={(open) => !open && cancelRecording()}>
      <DialogContent className="sm:max-w-md rr-ignore">
        {renderContent()}
      </DialogContent>
    </Dialog>
  );
}