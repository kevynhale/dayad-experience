import React, { useEffect, useRef, useState } from 'react';
import rrwebPlayer from 'rrweb-player';
import 'rrweb-player/dist/style.css';
import { useSessionRecording } from '@/context/SessionRecordingContext';
import { Button } from './ui/button';
import { X, Loader2, AlertTriangle } from 'lucide-react';
import { AiApiSettings, testAiConnection, analyzeSession } from '@/lib/aiApi';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const AI_SETTINGS_KEY = 'aiApiSettings';

export function SessionPlayer() {
  const { isPlaying, eventsToPlay, closePlayer } = useSessionRecording();
  const playerContainerRef = useRef<HTMLDivElement>(null);
  const playerInstance = useRef<any>(null);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiAvailable, setAiAvailable] = useState(false);

  useEffect(() => {
    // Check for AI settings as soon as the component decides to play.
    const savedSettings = localStorage.getItem(AI_SETTINGS_KEY);
    if (savedSettings) {
      try {
        const settings = JSON.parse(savedSettings);
        if (settings.apiKey && settings.apiUrl && settings.modelName) {
          setAiAvailable(true);
        }
      } catch (e) {
        console.error("Could not parse AI settings", e);
      }
    }
  }, []);

  useEffect(() => {
    if (isPlaying && eventsToPlay.length > 0 && playerContainerRef.current) {
      const container = playerContainerRef.current;

      // Cleanup previous instance
      if (playerInstance.current) {
        playerInstance.current.pause();
      }
      while (container.firstChild) {
        container.removeChild(container.firstChild);
      }

      // Create new player instance that fills its container
      playerInstance.current = new rrwebPlayer({
        target: container,
        props: {
          events: eventsToPlay,
          autoPlay: true,
          width: container.clientWidth,
          height: container.clientHeight,
        },
      });

      // AI Analysis logic
      const runAnalysis = async () => {
        try {
          const savedSettings = localStorage.getItem(AI_SETTINGS_KEY);
          if (savedSettings) {
            const settings: AiApiSettings = JSON.parse(savedSettings);
            setIsAnalyzing(true);
            setAiError(null);
            const analysisResult = await analyzeSession(settings, eventsToPlay);
            if (analysisResult.success) {
              setAnalysis(analysisResult.message);
            } else {
              setAiError(`Analysis failed: ${analysisResult.message}`);
            }
            setIsAnalyzing(false);
          }
        } catch (error) {
          console.error("Error during AI analysis:", error);
          setAiError("An unexpected error occurred during analysis.");
        }
      };

      if (aiAvailable) {
        runAnalysis();
      }
    }

    return () => {
      if (playerInstance.current) {
        playerInstance.current.pause();
        playerInstance.current = null;
      }
      setAnalysis(null);
      setIsAnalyzing(false);
      setAiError(null);
    };
  }, [isPlaying, eventsToPlay, aiAvailable]);

  if (!isPlaying) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[999] bg-black/50 backdrop-blur-sm flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-2xl p-4 relative flex gap-4 w-[95vw] h-[90vh]">
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 z-10 bg-white/50 hover:bg-white/80"
          onClick={closePlayer}
        >
          <X className="w-5 h-5" />
        </Button>
        
        <div ref={playerContainerRef} className="flex-1 h-full bg-gray-100 rounded-md"></div>

        {aiAvailable && (
          <div className="w-1/3 h-full flex flex-col border-l border-gray-200 pl-4">
            <h2 className="text-lg font-bold mb-2 flex-shrink-0">AI Session Analysis</h2>
            <div className="flex-1 overflow-y-auto prose prose-sm max-w-none">
              {isAnalyzing && (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center text-gray-500">
                    <Loader2 className="w-8 h-8 animate-spin mx-auto mb-2" />
                    <p>Analyzing session...</p>
                  </div>
                </div>
              )}
              {aiError && (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center text-red-600 bg-red-50 p-4 rounded-lg">
                    <AlertTriangle className="w-8 h-8 mx-auto mb-2" />
                    <p className="font-semibold">Error</p>
                    <p className="text-xs">{aiError}</p>
                  </div>
                </div>
              )}
              {analysis && (
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {analysis}
                </ReactMarkdown>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}