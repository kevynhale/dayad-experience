import React, { useEffect, useRef } from 'react';
import rrwebPlayer from 'rrweb-player';
import 'rrweb-player/dist/style.css';
import { useSessionRecording } from '@/context/SessionRecordingContext';
import { Button } from './ui/button';
import { X } from 'lucide-react';

export function SessionPlayer() {
  const { isPlaying, eventsToPlay, closePlayer } = useSessionRecording();
  const playerRef = useRef<HTMLDivElement>(null);
  const playerInstance = useRef<any>(null);

  useEffect(() => {
    if (isPlaying && eventsToPlay.length > 0 && playerRef.current) {
      // Destroy previous instance if it exists
      if (playerInstance.current) {
        playerInstance.current.pause();
        playerInstance.current = null;
      }
      
      // Clear the container
      while (playerRef.current.firstChild) {
        playerRef.current.removeChild(playerRef.current.firstChild);
      }

      // Create a new player instance
      playerInstance.current = new rrwebPlayer({
        target: playerRef.current,
        props: {
          events: eventsToPlay,
          autoPlay: true,
          width: window.innerWidth * 0.8,
          height: window.innerHeight * 0.8,
        },
      });
    }

    return () => {
      // Cleanup on unmount or when isPlaying becomes false
      if (playerInstance.current) {
        playerInstance.current.pause();
        playerInstance.current = null;
      }
    };
  }, [isPlaying, eventsToPlay]);

  if (!isPlaying) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[999] bg-black/50 backdrop-blur-sm flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-2xl p-4 relative">
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 z-10 bg-white/50 hover:bg-white/80"
          onClick={closePlayer}
        >
          <X className="w-5 h-5" />
        </Button>
        <div ref={playerRef}></div>
      </div>
    </div>
  );
}