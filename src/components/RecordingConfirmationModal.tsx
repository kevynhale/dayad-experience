import React, { useState, useEffect, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Mic, Volume2 } from 'lucide-react';

type RecordingConfirmationModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (audioStream: MediaStream | null) => void;
};

export function RecordingConfirmationModal({ open, onOpenChange, onConfirm }: RecordingConfirmationModalProps) {
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [permissionGranted, setPermissionGranted] = useState<boolean | null>(null);
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [selectedDevice, setSelectedDevice] = useState<string>('');
  const [countdown, setCountdown] = useState<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    if (open && audioEnabled) {
      const getAudioPermission = async () => {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          streamRef.current = stream;
          setPermissionGranted(true);
          const audioDevices = (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === 'audioinput');
          setDevices(audioDevices);
          if (audioDevices.length > 0) {
            setSelectedDevice(audioDevices[0].deviceId);
          }
        } catch (err) {
          console.error("Error getting audio permission:", err);
          setPermissionGranted(false);
          setAudioEnabled(false); // Toggle back off if permission is denied
        }
      };
      getAudioPermission();
    } else if (!audioEnabled && streamRef.current) {
      // Stop the stream if audio is disabled
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
      setPermissionGranted(null);
      setDevices([]);
      setSelectedDevice('');
    }
  }, [open, audioEnabled]);

  // Cleanup stream on unmount/close
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const handleStart = () => {
    setCountdown(3);
    const timer = setInterval(() => {
      setCountdown(c => {
        if (c === null || c <= 1) {
          clearInterval(timer);
          onConfirm(audioEnabled ? streamRef.current : null);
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
    setAudioEnabled(false);
    setPermissionGranted(null);
    setCountdown(null);
  };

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
                    <Button variant="outline" size="sm" className="w-full" disabled>
                      <Volume2 className="w-4 h-4 mr-2" />
                      Test Audio (Not implemented)
                    </Button>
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
            <Button onClick={handleStart}>Ready</Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}