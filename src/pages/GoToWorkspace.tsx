import React, { useState, useMemo, useRef } from 'react';
import { X, Search, Check, ChevronsUpDown, Play, Download as DownloadIcon, Trash2, Mic } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { useAccount } from '@/context/AccountContext';
import { useUser } from '@/context/UserContext';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { showSuccess, showError } from '@/utils/toast';
import { useSessionRecording } from '@/context/SessionRecordingContext';
import { RecordedSession } from '@/context/SessionRecordingContext';
import { AiSettings } from '@/components/AiSettings';
import { INDUSTRIES } from '@/data/generateDemoData';
import pako from 'pako';
import { GoToGLogoIcon } from '@/components/icons/GoToGLogoIcon';

// Helper to get initials
function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export const REGIONS = [
  { value: 'us', label: 'United States (us)', lang: 'en', fakerLocale: 'en' },
  { value: 'es', label: 'Spain (es)', lang: 'es', fakerLocale: 'es' },
  { value: 'br', label: 'Brazil (br)', lang: 'pt', fakerLocale: 'pt_BR' },
  { value: 'fr', label: 'France (fr)', lang: 'fr', fakerLocale: 'fr' },
  { value: 'de', label: 'Germany (de)', lang: 'en', fakerLocale: 'de' },
];

const ENGINES = [
  {
    key: 'inbox',
    name: 'Inbox Engine',
    description: 'Simulates incoming and outgoing conversations across various channels like SMS, email, and webchat. It intelligently assigns conversations to team members and generates realistic message threads based on inbox type (e.g., Sales, Support).',
    defaultInterval: 5000,
  },
  {
    key: 'calls',
    name: 'Call Simulation Engine',
    description: 'Generates a history of incoming, outgoing, and missed calls. It also simulates live call events, such as an incoming call notification appearing in the app, to test real-time telephony features.',
    defaultInterval: 15000,
  },
  {
    key: 'user_status',
    name: 'User Status Engine',
    description: 'Periodically updates the online status of various users in the account to simulate a live team environment. This helps in testing presence indicators and user availability features.',
    defaultInterval: 2000,
  },
];

function SessionListItem({ session, onPlay, onDownload }: { session: RecordedSession; onPlay: () => void; onDownload: () => void; }) {
  const duration = (session.endTime - session.startTime) / 1000;
  const formattedDuration = new Date(duration * 1000).toISOString().slice(14, 19);
  const formattedStartTime = new Date(session.startTime).toLocaleString();
  const hasAudio = !!session.audioDataUrl;

  return (
    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
      <div className="flex items-center gap-4">
        <div className="w-24 h-16 bg-gray-200 rounded flex items-center justify-center">
          <Play className="w-8 h-8 text-gray-400" />
        </div>
        <div>
          <p className="font-semibold flex items-center gap-2">
            Session Recording
            {hasAudio && <Mic className="w-4 h-4 text-blue-600" title="Contains audio" />}
          </p>
          <p className="text-sm text-gray-500">Started: {formattedStartTime}</p>
          <p className="text-sm text-gray-500">Duration: {formattedDuration}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={onPlay}>
          <Play className="w-4 h-4 mr-2" />
          Replay
        </Button>
        <Button variant="outline" size="sm" onClick={onDownload}>
          <DownloadIcon className="w-4 h-4 mr-2" />
          Download
        </Button>
      </div>
    </div>
  );
}

export default function GoToWorkspace() {
  const navigate = useNavigate();
  const { data, resetAccountData, switchRegion, switchIndustry, currentRegion } = useAccount();
  const { currentUser, switchUser } = useUser();
  const [userSearch, setUserSearch] = useState('');
  const [userOpen, setUserOpen] = useState(false);
  const [regionOpen, setRegionOpen] = useState(false);
  const [industryOpen, setIndustryOpen] = useState(false);
  const [region, setRegion] = useState(currentRegion);
  const { isRecording, startRecording, stopRecording, playRecording, recordedSessions, clearRecordings } = useSessionRecording();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [engineStates, setEngineStates] = useState(() => {
    try {
      const saved = localStorage.getItem('demoEngineStates');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (error) {
      console.error("Failed to parse engine states from localStorage", error);
    }
    const initialState: Record<string, { enabled: boolean; interval: number }> = {};
    ENGINES.forEach(engine => {
      initialState[engine.key] = { enabled: true, interval: engine.defaultInterval };
    });
    return initialState;
  });

  const [initialEngineStates, setInitialEngineStates] = useState(engineStates);
  const isDirty = JSON.stringify(engineStates) !== JSON.stringify(initialEngineStates);

  const users = data.users || [];

  const sortedUsers = useMemo(() => {
    if (!currentUser) return users;
    return [
      currentUser,
      ...users.filter(u => u.id !== currentUser.id)
    ];
  }, [users, currentUser]);

  const filteredUsers = sortedUsers.filter(user =>
    user.name.toLowerCase().includes(userSearch.toLowerCase())
  );

  const handleRegionChange = (newRegionValue: string) => {
    const newRegion = REGIONS.find(r => r.value === newRegionValue);
    if (newRegion) {
      setRegion(newRegion.value);
      switchRegion(newRegion.value, newRegion.lang, newRegion.fakerLocale);
    }
  };

  const handleIndustryChange = (newIndustry: string) => {
    switchIndustry(newIndustry);
  };

  const handleEngineToggle = (key: string) => {
    setEngineStates(prev => ({
      ...prev,
      [key]: { ...prev[key], enabled: !prev[key].enabled },
    }));
  };

  const handleIntervalChange = (key: string, value: string) => {
    const interval = parseInt(value, 10);
    if (!isNaN(interval)) {
      setEngineStates(prev => ({
        ...prev,
        [key]: { ...prev[key], interval },
      }));
    }
  };

  const handleSaveChanges = () => {
    try {
      const newStates = JSON.stringify(engineStates);
      localStorage.setItem('demoEngineStates', newStates);
      window.dispatchEvent(new StorageEvent('storage', {
        key: 'demoEngineStates',
        newValue: newStates,
        oldValue: JSON.stringify(initialEngineStates),
        storageArea: localStorage,
      }));
      setInitialEngineStates(engineStates);
      showSuccess("Settings saved successfully!");
    } catch (error) {
      console.error("Failed to save engine states to localStorage", error);
    }
  };

  const handleCancel = () => {
    setEngineStates(initialEngineStates);
  };

  const handleDownload = (session: RecordedSession) => {
    if (!session) return;
    
    const compressedEvents = pako.deflate(JSON.stringify(session.events));
    
    const downloadableSession = {
      id: session.id,
      startTime: session.startTime,
      endTime: session.endTime,
      audioDataUrl: session.audioDataUrl,
      compressedEvents: Array.from(compressedEvents), 
    };

    const json = JSON.stringify(downloadableSession);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `session-${session.id}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result;
        if (typeof content === 'string') {
          const uploadedData = JSON.parse(content);
          
          let events;
          if (uploadedData.compressedEvents) {
            const compressedArray = new Uint8Array(uploadedData.compressedEvents);
            const decompressedString = pako.inflate(compressedArray, { to: 'string' });
            events = JSON.parse(decompressedString);
          } else {
            events = uploadedData.events;
          }

          if (!events) {
            throw new Error("No session events found in the file.");
          }

          const session: RecordedSession = {
            id: uploadedData.id || `uploaded-session-${Date.now()}`,
            startTime: uploadedData.startTime,
            endTime: uploadedData.endTime,
            audioDataUrl: uploadedData.audioDataUrl,
            events: events,
          };

          playRecording(session);
          showSuccess('Session playback started.');
        }
      } catch (error) {
        console.error("Failed to parse or decompress session file", error);
        showError("Failed to load session file. It may be corrupted.");
      }
    };
    reader.readAsText(file);
  };

  const handleStartRecording = () => {
    navigate(-1); // Close the demo data panel first
    setTimeout(() => {
      startRecording(); // This will now open the modal
    }, 100); // A small delay to ensure the panel is closed
  };

  return (
    <div className="fixed inset-0 z-[200] bg-white/90 backdrop-blur-sm flex items-center justify-center">
      <div className="bg-white w-full h-full max-w-5xl max-h-[90vh] rounded-2xl shadow-2xl border border-gray-200 flex flex-col">
        <header className="flex items-center justify-between p-6 border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center gap-3">
            <GoToGLogoIcon className="w-8 h-8" />
            <h1 className="text-2xl font-bold">GoTo Workspace</h1>
          </div>
          <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-gray-100">
            <X className="w-6 h-6" />
          </button>
        </header>

        <main className="flex-1 p-8 overflow-y-auto space-y-10">
          <AiSettings />

          {/* --- Session Recording Section --- */}
          <section>
            <h2 className="text-xl font-semibold mb-3">Session Recording</h2>
            <div className="p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">Record & Playback</h3>
                  <p className="text-sm text-gray-500">Capture user interactions and replay them for debugging or demos.</p>
                </div>
                <div className="flex items-center gap-2">
                  {isRecording ? (
                    <Button onClick={stopRecording} variant="destructive">Stop Session</Button>
                  ) : (
                    <Button onClick={handleStartRecording}>Start Session</Button>
                  )}
                  <Button onClick={() => fileInputRef.current?.click()} variant="outline">Upload & Replay</Button>
                  <input type="file" ref={fileInputRef} onChange={handleUpload} accept=".json" className="hidden" />
                </div>
              </div>
              {isRecording && <p className="text-sm text-green-600 mt-2">Recording in progress...</p>}
            </div>
            
            {recordedSessions.length > 0 && (
              <div className="mt-6">
                <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-medium">Recorded Sessions</h3>
                    <Button variant="ghost" size="sm" onClick={clearRecordings}>
                        <Trash2 className="w-4 h-4 mr-2" />
                        Clear All
                    </Button>
                </div>
                <div className="space-y-3">
                  {recordedSessions.map(session => (
                    <SessionListItem 
                      key={session.id} 
                      session={session} 
                      onPlay={() => playRecording(session)}
                      onDownload={() => handleDownload(session)}
                    />
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* --- Reset Section --- */}
          <section>
            <h2 className="text-xl font-semibold mb-3">Global Actions</h2>
            <div className="p-4 border border-gray-200 rounded-lg flex items-center justify-between">
              <div>
                <h3 className="font-medium">Reset All Data</h3>
                <p className="text-sm text-gray-500">Reloads the application and generates a fresh set of demo data for the current account.</p>
              </div>
              <Button variant="destructive" onClick={resetAccountData}>Reset Data</Button>
            </div>
          </section>

          {/* --- User & Region Section --- */}
          <section>
            <h2 className="text-xl font-semibold mb-3">Context Simulation</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4 border border-gray-200 rounded-lg">
                <h3 className="font-medium mb-2">Current User</h3>
                <p className="text-sm text-gray-500 mb-3">Switch the active user context for the application.</p>
                <Popover open={userOpen} onOpenChange={setUserOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      role="combobox"
                      aria-expanded={userOpen}
                      className="w-full justify-between h-11"
                    >
                      {currentUser ? (
                        <div className="flex items-center gap-2">
                          <Avatar className="w-6 h-6">
                            <AvatarImage src={currentUser.avatar} />
                            <AvatarFallback>{getInitials(currentUser.name)}</AvatarFallback>
                          </Avatar>
                          <span className="truncate">{currentUser.name}</span>
                        </div>
                      ) : "Select user..."}
                      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent
                    onPointerDownOutside={(e) => e.preventDefault()}
                    className="w-[--radix-popover-trigger-width] p-0 z-[210]"
                    side="bottom"
                    align="start"
                  >
                    <div className="p-2">
                      <Input
                        placeholder="Search users..."
                        value={userSearch}
                        onChange={(e) => setUserSearch(e.target.value)}
                        className="mb-2"
                      />
                    </div>
                    <div className="max-h-60 overflow-y-auto">
                      {filteredUsers.map(user => (
                        <button
                          key={user.id}
                          onClick={() => {
                            switchUser(user.id);
                            setUserOpen(false);
                          }}
                          className="w-full text-left flex items-center gap-2 px-3 py-2 hover:bg-gray-100"
                        >
                          <Check className={`w-4 h-4 ${currentUser?.id === user.id ? 'opacity-100' : 'opacity-0'}`} />
                          <Avatar className="w-6 h-6">
                            <AvatarImage src={user.avatar} />
                            <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                          </Avatar>
                          <span className="truncate">{user.name}</span>
                        </button>
                      ))}
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
              <div className="p-4 border border-gray-200 rounded-lg">
                <h3 className="font-medium mb-2">Region</h3>
                <p className="text-sm text-gray-500 mb-3">Generate localized data and set the application language.</p>
                <Popover open={regionOpen} onOpenChange={setRegionOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      role="combobox"
                      aria-expanded={regionOpen}
                      className="w-full justify-between h-11"
                    >
                      {REGIONS.find(r => r.value === region)?.label || "Select region..."}
                      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent
                    onPointerDownOutside={(e) => e.preventDefault()}
                    className="w-[--radix-popover-trigger-width] p-0 z-[210]"
                    side="bottom"
                    align="start"
                  >
                    <div className="max-h-60 overflow-y-auto">
                      {REGIONS.map(r => (
                        <button
                          key={r.value}
                          onClick={() => {
                            handleRegionChange(r.value);
                            setRegionOpen(false);
                          }}
                          className="w-full text-left flex items-center gap-2 px-3 py-2 hover:bg-gray-100"
                        >
                          <Check className={`w-4 h-4 ${region === r.value ? 'opacity-100' : 'opacity-0'}`} />
                          <span>{r.label}</span>
                        </button>
                      ))}
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
              <div className="p-4 border border-gray-200 rounded-lg">
                <h3 className="font-medium mb-2">Industry</h3>
                <p className="text-sm text-gray-500 mb-3">Regenerate data for the current account based on an industry.</p>
                <Popover open={industryOpen} onOpenChange={setIndustryOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      role="combobox"
                      aria-expanded={industryOpen}
                      className="w-full justify-between h-11"
                    >
                      {data.industry || "Select industry..."}
                      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent
                    onPointerDownOutside={(e) => e.preventDefault()}
                    className="w-[--radix-popover-trigger-width] p-0 z-[210]"
                    side="bottom"
                    align="start"
                  >
                    <div className="max-h-60 overflow-y-auto">
                      {INDUSTRIES.map(industry => (
                        <button
                          key={industry}
                          onClick={() => {
                            handleIndustryChange(industry);
                            setIndustryOpen(false);
                          }}
                          className="w-full text-left flex items-center gap-2 px-3 py-2 hover:bg-gray-100"
                        >
                          <Check className={`w-4 h-4 ${data.industry === industry ? 'opacity-100' : 'opacity-0'}`} />
                          <span>{industry}</span>
                        </button>
                      ))}
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          </section>

          {/* --- Engines Section --- */}
          <section>
            <h2 className="text-xl font-semibold mb-3">Data Simulation Engines</h2>
            <div className="space-y-4">
              {ENGINES.map(engine => (
                <div key={engine.key} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-medium">{engine.name}</h3>
                      <p className="text-sm text-gray-500 max-w-md mt-1">{engine.description}</p>
                    </div>
                    <Switch
                      checked={engineStates[engine.key].enabled}
                      onCheckedChange={() => handleEngineToggle(engine.key)}
                    />
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <label className="flex items-center gap-3">
                      <span className="text-sm font-medium">Run interval (ms):</span>
                      <Input
                        type="number"
                        value={engineStates[engine.key].interval}
                        onChange={(e) => handleIntervalChange(engine.key, e.target.value)}
                        className="w-32"
                        disabled={!engineStates[engine.key].enabled}
                      />
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
        <footer className="flex items-center justify-end p-6 border-t border-gray-200 flex-shrink-0 h-[89px]">
          {isDirty && (
            <div className="flex items-center justify-end">
              <Button variant="outline" onClick={handleCancel}>Cancel</Button>
              <Button onClick={handleSaveChanges} className="ml-2">Save</Button>
            </div>
          )}
        </footer>
      </div>
    </div>
  );
}