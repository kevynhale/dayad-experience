import React, { useEffect, useRef, useState, useCallback } from 'react';
import rrwebPlayer from 'rrweb-player';
import 'rrweb-player/dist/style.css';
import { useSessionRecording } from '@/context/SessionRecordingContext';
import { Button } from './ui/button';
import { X, Loader2, AlertTriangle, Play, Pause, Maximize, ChevronLeft, ChevronRight } from 'lucide-react';
import { AiApiSettings, analyzeSession } from '@/lib/aiApi';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const AI_SETTINGS_KEY = 'aiApiSettings';

function ScoreCard({ title, value, description }: { title: string; value: number; description: string }) {
  const getColor = (score: number) => {
    if (score >= 85) return { text: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200' };
    if (score >= 60) return { text: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-200' };
    return { text: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200' };
  };

  const { text, bg, border } = getColor(value);

  return (
    <div className={`p-3 rounded-lg border ${bg} ${border}`}>
      <div className="flex justify-between items-baseline">
        <h4 className="font-semibold text-gray-800 text-sm">{title}</h4>
        <p className={`text-2xl font-bold ${text}`}>{value} <span className="text-base font-medium text-gray-500">/ 100</span></p>
      </div>
      <p className="text-xs text-gray-500 mt-1">{description}</p>
    </div>
  );
}

function formatTime(ms: number) {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
  const seconds = (totalSeconds % 60).toString().padStart(2, '0');
  return `${minutes}:${seconds}`;
}

export function SessionPlayer() {
  const { isPlaying, sessionToPlay, closePlayer } = useSessionRecording();
  const playerContainerRef = useRef<HTMLDivElement>(null);
  const playerInstance = useRef<any>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLInputElement>(null);

  const [analysis, setAnalysis] = useState<string | null>(null);
  const [scores, setScores] = useState<Record<string, number> | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiAvailable, setAiAvailable] = useState(false);
  const [isPlayerPlaying, setIsPlayerPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [totalDuration, setTotalDuration] = useState(0);
  const [speed, setSpeed] = useState(1);
  const isSeekingRef = useRef(false);
  const animationFrameId = useRef<number>();
  const [isAiPanelCollapsed, setIsAiPanelCollapsed] = useState(false);

  useEffect(() => {
    return () => {
      closePlayer();
    };
  }, [closePlayer]);

  useEffect(() => {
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

  const handleTogglePlay = () => {
    if (!playerInstance.current) return;

    if (isPlayerPlaying) {
      playerInstance.current.pause();
      audioRef.current?.pause();
    } else {
      playerInstance.current.play(currentTime);
      if (audioRef.current) {
        audioRef.current.currentTime = currentTime / 1000;
        audioRef.current.play();
      }
    }
  };

  const handleSeekChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = Number(e.target.value);
    setCurrentTime(newTime);
    if (isSeekingRef.current && audioRef.current) {
      audioRef.current.currentTime = newTime / 1000;
    }
  };

  const handleSeekMouseUp = () => {
    window.removeEventListener('mouseup', handleSeekMouseUp);
    if (sliderRef.current) {
      const newTime = Number(sliderRef.current.value);
      if (playerInstance.current) {
        if (isPlayerPlaying) {
          playerInstance.current.play(newTime);
        } else {
          playerInstance.current.pause(newTime);
        }
      }
      if (audioRef.current) {
        audioRef.current.currentTime = newTime / 1000;
      }
    }
    isSeekingRef.current = false;
  };

  const handleSeekMouseDown = () => {
    isSeekingRef.current = true;
    if (isPlayerPlaying) {
      playerInstance.current?.pause();
      audioRef.current?.pause();
    }
    window.addEventListener('mouseup', handleSeekMouseUp);
  };

  const handleFullscreen = () => {
    if (!modalRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      modalRef.current.requestFullscreen();
    }
  };

  useEffect(() => {
    if (playerInstance.current) {
      playerInstance.current.setConfig({ speed });
    }
    if (audioRef.current) {
      audioRef.current.playbackRate = speed;
    }
  }, [speed]);

  const initializePlayer = useCallback(() => {
    if (!isPlaying || !sessionToPlay || !playerContainerRef.current) {
      return;
    }

    const container = playerContainerRef.current;
    if (playerInstance.current) {
      playerInstance.current.pause();
    }
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }

    const player = new rrwebPlayer({
      target: container,
      props: {
        events: sessionToPlay.events,
        autoPlay: false,
        showController: false,
        width: container.clientWidth,
        height: container.clientHeight,
        speed: speed,
        speedOption: [1, 2, 4, 8],
      },
    });
    playerInstance.current = player;

    const replayer = player.getReplayer();
    const meta = replayer.getMetaData();
    setTotalDuration(meta.totalTime);

    const updateTime = () => {
      if (!isSeekingRef.current && playerInstance.current) {
        setCurrentTime(playerInstance.current.getReplayer().getCurrentTime());
      }
      animationFrameId.current = requestAnimationFrame(updateTime);
    };

    const startUpdating = () => {
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
      animationFrameId.current = requestAnimationFrame(updateTime);
    };

    const stopUpdating = () => {
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
    };

    const onStart = () => { setIsPlayerPlaying(true); startUpdating(); };
    const onPause = () => { setIsPlayerPlaying(false); stopUpdating(); };
    const onResume = () => { setIsPlayerPlaying(true); startUpdating(); };
    const onFinish = () => {
      setIsPlayerPlaying(false);
      stopUpdating();
      setCurrentTime(meta.totalTime);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    };

    replayer.on('start', onStart);
    replayer.on('pause', onPause);
    replayer.on('resume', onResume);
    replayer.on('finish', onFinish);

    return () => {
      if (player) {
        const replayer = player.getReplayer();
        replayer.off('start', onStart);
        replayer.off('pause', onPause);
        replayer.off('resume', onResume);
        replayer.off('finish', onFinish);
        player.pause();
      }
      stopUpdating();
      playerInstance.current = null;
    };
  }, [isPlaying, sessionToPlay, speed]);

  useEffect(() => {
    const cleanup = initializePlayer();
    return cleanup;
  }, [initializePlayer]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setTimeout(() => {
        if (playerContainerRef.current) {
          const wasPlaying = isPlayerPlaying;
          const time = currentTime;
          
          initializePlayer();
          
          if (playerInstance.current) {
            if (wasPlaying) {
              playerInstance.current.play(time);
            } else {
              playerInstance.current.pause(time);
            }
          }
          if (audioRef.current) {
            audioRef.current.currentTime = time / 1000;
            if (wasPlaying) {
              audioRef.current.play();
            }
          }
        }
      }, 100);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, [initializePlayer, isPlayerPlaying, currentTime]);

  useEffect(() => {
    if (!isPlaying || !sessionToPlay || !aiAvailable) return;

    const runAnalysis = async () => {
      try {
        const savedSettings = localStorage.getItem(AI_SETTINGS_KEY);
        if (savedSettings) {
          const settings: AiApiSettings = JSON.parse(savedSettings);
          setIsAnalyzing(true);
          setAiError(null);
          setAnalysis(null);
          setScores(null);
          const analysisResult = await analyzeSession(settings, sessionToPlay.events);
          if (analysisResult.success && analysisResult.data) {
            setScores(analysisResult.data.scores || null);
            setAnalysis(analysisResult.data.analysis || "No analysis text provided.");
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

    runAnalysis();
  }, [isPlaying, sessionToPlay, aiAvailable]);

  if (!isPlaying) {
    return null;
  }

  return (
    <div ref={modalRef} className="fixed inset-0 z-[999] bg-black/50 backdrop-blur-sm flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-2xl p-4 relative flex gap-4 w-[95vw] h-[90vh] overflow-hidden">
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 z-10 bg-white/50 hover:bg-white/80"
          onClick={closePlayer}
        >
          <X className="w-5 h-5" />
        </Button>
        
        <div className="flex-1 flex flex-col min-h-0">
          <div ref={playerContainerRef} className="flex-1 bg-gray-100 rounded-md overflow-hidden flex items-center justify-center"></div>
          {sessionToPlay?.audioDataUrl && (
            <audio ref={audioRef} src={sessionToPlay.audioDataUrl} className="hidden" />
          )}
          <div className="flex items-center gap-4 px-2 py-2">
            <Button onClick={handleTogglePlay} size="icon" className="rounded-full w-8 h-8">
              {isPlayerPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </Button>
            <span className="text-xs font-mono text-gray-600">{formatTime(currentTime)}</span>
            <input
              ref={sliderRef}
              type="range"
              min="0"
              max={totalDuration || 0}
              value={currentTime}
              onChange={handleSeekChange}
              onMouseDown={handleSeekMouseDown}
              className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600 flex-1"
            />
            <span className="text-xs font-mono text-gray-600">{formatTime(totalDuration)}</span>
            <div className="flex items-center gap-1">
              {[1, 2, 4, 8].map(rate => (
                <Button
                  key={rate}
                  variant={speed === rate ? 'secondary' : 'ghost'}
                  size="sm"
                  className="text-xs px-2 h-7"
                  onClick={() => setSpeed(rate)}
                >
                  {rate}x
                </Button>
              ))}
            </div>
            <Button variant="ghost" size="icon" onClick={handleFullscreen}>
              <Maximize className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {aiAvailable && (
          <div className={`relative transition-all duration-300 ${isAiPanelCollapsed ? 'w-10' : 'w-1/3'}`}>
            <Button
              variant="ghost"
              size="icon"
              className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 bg-white border rounded-full h-6 w-6"
              onClick={() => setIsAiPanelCollapsed(!isAiPanelCollapsed)}
            >
              {isAiPanelCollapsed ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </Button>
            <div className={`h-full flex flex-col border-l border-gray-200 pl-4 transition-opacity duration-300 ${isAiPanelCollapsed ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
              <h2 className="text-lg font-bold mb-2 flex-shrink-0">AI Session Analysis</h2>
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
              {scores && (
                <div className="grid grid-cols-2 gap-3 mb-4 flex-shrink-0">
                  <ScoreCard title="Usability Score" value={scores.usability} description="Overall ease of use" />
                  <ScoreCard title="Task Completion" value={scores.taskCompletion} description="Goal achievement" />
                  <ScoreCard title="Efficiency Score" value={scores.efficiency} description="Steps/time vs. ideal" />
                  <ScoreCard title="Error Score" value={scores.error} description="Friction/issues" />
                </div>
              )}
              <div className="flex-1 overflow-y-auto prose prose-sm max-w-none">
                {analysis && (
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {analysis}
                  </ReactMarkdown>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}