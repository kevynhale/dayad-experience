import React, { useState, useEffect, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Mic, Volume2, CheckCircle } from 'lucide-react';

type RecordingConfirmationModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (audioStream: MediaStream | null) => void;
};

export function RecordingConfirmationModal({ open, onOpenChange, onConfirm }: RecordingConfirmationModalProps) {
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [permissionGranted, setPermissionGranted] = useState<boolean | null>(null);
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [selectedDevice, setSelectedDevice] = useState<string>('');
  const [countdown, setCountdown] = useState<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [isTestingAudio, setIsTestingAudio] = useState(false);
  const [testResult, setTestResult] = useState<'success' | 'no_signal' | null>(null);
  const animationFrameId = useRef<number>();

  useEffect(() => {
    if (open && audioEnabled) {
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
          console.error("Error getting audio permission:", err);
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
  }, [open, audioEnabled, selectedDevice]);

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, []);

  const handleTestAudio = () => {
    if (!streamRef.current) return;
    setIsTestingAudio(true);
    setTestResult(null);

    const audioContext = new AudioContext();
    const analyser = audioContext.createAnalyser();
    const source = audioContext.createMediaStreamSource(streamRef.current);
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
        setTestResult('success');
        setIsTestingAudio(false);
        audioContext.close();
        return;
      }

      if (Date.now() - testStartTime > 3000) {
        if (!signalDetected) {
          setTestResult('no_signal');
        }
        setIsTestingAudio(false);
        audioContext.close();
        return;
      }
      animationFrameId.current = requestAnimationFrame(checkSignal);
    };
    checkSignal();
  };

  const handleStart = () => {
    setCountdown(3);
    const timer = setInterval(() => {
      setCountdown(c => {
        if (c === null || c <= 1) {
          clearInterval(timer);
          onConfirm(audioEnabled ? streamRef.current : null);
          streamRef.current = null; // Context now owns the stream
          onOpenChange(false);
          setCountdown(null);
          return null;
        }
        return c - 1;
      });
    }, 1000);
  };

  const handleCancel = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    onOpenChange(false);
    setAudioEnabled(true); // Reset to default
    setPermissionGranted(null);
    setCountdown(null);
    setIsTestingAudio(false);
    setTestResult(null);
  };

  const isReadyDisabled = audioEnabled && testResult !== 'success';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Ready to Record?</DialogTitle>
        </DialogHeader>
        {countdown !== null ? (
          <div className="flex items-center justify-center h-48 text-8xl font-bold">
            {countdown}
          </div>
        ) : (
          <div className="py-4 space-y-6">
            <p>You are about to start a new session recording.</p>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <label htmlFor="audio-toggle" className="font-medium">Enable audio recording</label>
              <Switch id="audio-toggle" checked={audioEnabled} onCheckedChange={setAudioEnabled} />
            </div>
            {audioEnabled && (
              <div className="p-3 border border-gray-200 rounded-lg space-y-3">
                {permissionGranted === true && (
                  <>
                    <p className="text-sm text-gray-600">
                      Great! As you navigate, please share your thoughts out loud. Your feedback is valuable.
                    </p>
                    <div>
                      <label className="text-xs font-medium text-gray-500">Audio Input</label>
                      <Select value={selectedDevice} onValueChange={setSelectedDevice}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select an input device" />
                        </SelectTrigger>
                        <SelectContent>
                          {devices.map(device => (
                            <SelectItem key={device.deviceId} value={device.deviceId}>
                              {device.label || `Microphone ${devices.indexOf(device) + 1}`}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <Button variant="outline" size="sm" className="w-full" onClick={handleTestAudio} disabled={isTestingAudio}>
                      {isTestingAudio ? <><Mic className="w-4 h-4 mr-2 animate-pulse" />Listening...</> : 
                       testResult === 'success' ? <><CheckCircle className="w-4 h-4 mr-2 text-green-600" />Test Successful!</> : 
                       <><Volume2 className="w-4 h-4 mr-2" />Test Audio</>}
                    </Button>
                    {testResult === 'no_signal' && <p className="text-xs text-red-600 text-center">No audio detected. Please check your microphone.</p>}
                  </>
                )}
                {permissionGranted === false && (
                  <p className="text-sm text-red-600">
                    Microphone access was denied. Please enable it in your browser settings to record audio.
                  </p>
                )}
                {permissionGranted === null && (
                  <p className="text-sm text-gray-600">
                    Requesting microphone permission...
                  </p>
                )}
              </div>
            )}
          </div>
        )}
        {countdown === null && (
          <DialogFooter>
            <Button variant="outline" onClick={handleCancel}>Cancel</Button>
            <Button onClick={handleStart} disabled={isReadyDisabled}>Ready</Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}