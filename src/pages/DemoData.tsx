import React, { useState, useMemo, useRef, useEffect } from 'react';
import { X, Search, Check, ChevronsUpDown, Play, Download as DownloadIcon, Trash2, SlidersHorizontal, BrainCircuit, Loader2, CheckCircle, XCircle } from 'lucide-react';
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
import { analyzeSessionWithAI, testAiConnection } from '@/utils/ai';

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
  { value: 'fr', label: 'France (fr)', lang: 'en', fakerLocale: 'fr' },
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

function SessionListItem({ session, onPlay, onDownload, onAnalyze }: { session: RecordedSession; onPlay: () => void; onDownload: () => void; onAnalyze: () => void; }) {
  const duration = (session.endTime - session.startTime) / 1000;
  const formattedDuration = new Date(duration * 1000).toISOString().slice(14, 19);
  const formattedStartTime = new Date(session.startTime).toLocaleString();

  return (
    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
      <div className="flex items-center gap-4">
        <div className="w-24 h-16 bg-gray-200 rounded flex items-center justify-center">
          <Play className="w-8 h-8 text-gray-400" />
        </div>
        <div>
          <p className="font-semibold">Session Recording</p>
          <p className="text-sm text-gray-500">Started: {formattedStartTime}</p>
          <p className="text-sm text-gray-500">Duration: {formattedDuration}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={onAnalyze}>
          <BrainCircuit className="w-4 h-4 mr-2" />
          Analyze
        </Button>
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

export default function DemoData() {
  const navigate = useNavigate();
  const { data, resetAccountData, switchRegion } = useAccount();
  const { currentUser, switchUser } = useUser();
  const [userSearch, setUserSearch] = useState('');
  const [userOpen, setUserOpen] = useState(false);
  const [regionOpen, setRegionOpen] = useState(false);
  const [region, setRegion] = useState('us');
  const { isRecording, startRecording, stopRecording, playRecording, recordedSessions, clearRecordings } = useSessionRecording();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isResetting, setIsResetting] = useState(false);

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

  // AI Settings State
  const PRESETS = {
    expertcity: {
      url: 'https://api.expertcity.com/v1/chat/completions',
      model: 'expert-city-4o',
    },
    custom: {
      url: '',
      model: '',
    },
  };
  const [aiProvider, setAiProvider] = useState('expertcity');
  const [apiKey, setApiKey] = useState('');
  const [apiUrl, setApiUrl] = useState(PRESETS.expertcity.url);
  const [modelName, setModelName] = useState(PRESETS.expertcity.model);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const [testStatus, setTestStatus] = useState<'idle' | 'testing' | 'success' | 'error'>('idle');
  const [testMessage, setTestMessage] = useState('');

  useEffect(() => {
    const savedSettings = sessionStorage.getItem('aiSettings');
    if (savedSettings) {
      try {
        const { provider, key, url, model } = JSON.parse(savedSettings);
        setAiProvider(provider);
        setApiKey(key);
        setApiUrl(url);
        setModelName(model);
      } catch (e) {
        console.error("Could not parse AI settings from session storage", e);
      }
    }
  }, []);

  useEffect(() => {
    setTestStatus('idle');
    setTestMessage('');
  }, [apiKey, apiUrl, modelName, aiProvider]);

  const handleSaveAiSettings = () => {
    const settings = { provider: aiProvider, key: apiKey, url: apiUrl, model: modelName };
    sessionStorage.setItem('aiSettings', JSON.stringify(settings));
    showSuccess("AI settings saved for this session.");
  };

  const handleResetAiSettings = () => {
    sessionStorage.removeItem('aiSettings');
    setAiProvider('expertcity');
    setApiKey('');
    setApiUrl(PRESETS.expertcity.url);
    setModelName(PRESETS.expertcity.model);
    showSuccess("AI settings reset to defaults.");
  };

  const handleProviderChange = (provider: 'expertcity' | 'custom') => {
    setAiProvider(provider);
    setApiUrl(PRESETS[provider as keyof typeof PRESETS].url);
    setModelName(PRESETS[provider as keyof typeof PRESETS].model);
  };

  const handleAnalyze = async (session: RecordedSession) => {
    if (!apiKey || !apiUrl || !modelName) {
      showError("Please configure and save your AI settings first.");
      return;
    }
    setIsAnalyzing(true);
    setAnalysisResult(null);
    try {
      const result = await analyzeSessionWithAI(session.events, { apiKey, apiUrl, modelName });
      setAnalysisResult(result);
    } catch (error: any) {
      setAnalysisResult(`Error: ${error.message}`);
      showError(`Analysis failed: ${error.message}`);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleTestConnection = async () => {
    setTestStatus('testing');
    setTestMessage('');
    try {
      await testAiConnection({ apiKey, apiUrl, modelName });
      setTestStatus('success');
      showSuccess("Connection successful!");
    } catch (error: any) {
      setTestStatus('error');
      setTestMessage(error.message);
      showError(`Connection failed: ${error.message}`);
    }
  };

  const handleRegionChange = (newRegionValue: string) => {
    const newRegion = REGIONS.find(r => r.value === newRegionValue);
    if (newRegion) {
      setRegion(newRegion.value);
      switchRegion(newRegion.value, newRegion.lang, newRegion.fakerLocale);
    }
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
    if (!session || !session.events) return;
    const json = JSON.stringify(session.events);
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
          const events = JSON.parse(content);
          playRecording(events);
          showSuccess('Session playback started.');
        }
      } catch (error) {
        console.error("Failed to parse session file", error);
      }
    };
    reader.readAsText(file);
  };

  const handleResetData = async () => {
    setIsResetting(true);
    try {
      await resetAccountData();
      showSuccess("Demo data has been reset.");
    } catch (error) {
      showError("Failed to reset demo data.");
      console.error(error);
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[200] bg-white/90 backdrop-blur-sm flex items-center justify-center">
      <div className="bg-white w-full h-full max-w-5xl max-h-[90vh] rounded-2xl shadow-2xl border border-gray-200 flex flex-col">
        <header className="flex items-center justify-between p-6 border-b border-gray-200 flex-shrink-0">
          <h1 className="text-2xl font-bold">Demo Data Control Panel</h1>
          <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-gray-100">
            <X className="w-6 h-6" />
          </button>
        </header>

        <main className="flex-1 p-8 overflow-y-auto space-y-10">
          {/* --- AI Analysis Section --- */}
          <section>
            <h2 className="text-xl font-semibold mb-3">AI Analysis Settings</h2>
            <div className="p-4 border border-gray-200 rounded-lg space-y-4">
              <div>
                <label className="text-sm font-medium">AI Provider</label>
                <div className="flex items-center gap-4 mt-1">
                  <Button variant={aiProvider === 'expertcity' ? 'default' : 'outline'} onClick={() => handleProviderChange('expertcity')}>ExpertCity</Button>
                  <Button variant={aiProvider === 'custom' ? 'default' : 'outline'} onClick={() => handleProviderChange('custom')}>Custom</Button>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="api-key" className="text-sm font-medium">API Key</label>
                  <Input id="api-key" type="password" placeholder="Enter your API key" value={apiKey} onChange={e => setApiKey(e.target.value)} />
                </div>
                <div>
                  <label htmlFor="api-url" className="text-sm font-medium">API Endpoint URL</label>
                  <Input id="api-url" placeholder="https://api.example.com/v1/analyze" value={apiUrl} onChange={e => setApiUrl(e.target.value)} disabled={aiProvider !== 'custom'} />
                </div>
              </div>
              <div>
                <label htmlFor="model-name" className="text-sm font-medium">Model Name</label>
                <Input id="model-name" placeholder="gpt-4o" value={modelName} onChange={e => setModelName(e.target.value)} disabled={aiProvider !== 'custom'} />
              </div>
              <div className="flex items-center justify-end gap-2">
                <div className="flex items-center gap-2 mr-auto">
                  {testStatus === 'testing' && <Loader2 className="w-4 h-4 animate-spin" />}
                  {testStatus === 'success' && <CheckCircle className="w-4 h-4 text-green-500" />}
                  {testStatus === 'error' && <XCircle className="w-4 h-4 text-red-500" />}
                  {testMessage && <span className="text-sm text-red-500">{testMessage}</span>}
                </div>
                <Button variant="outline" onClick={handleTestConnection} disabled={testStatus === 'testing'}>
                  {testStatus === 'testing' ? 'Testing...' : 'Test Connection'}
                </Button>
                <Button variant="outline" onClick={handleResetAiSettings}>Reset</Button>
                <Button onClick={handleSaveAiSettings}>Save Settings</Button>
              </div>
            </div>
          </section>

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
                    <Button onClick={startRecording}>Start Session</Button>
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
                      onPlay={() => playRecording(session.events)}
                      onDownload={() => handleDownload(session)}
                      onAnalyze={() => handleAnalyze(session)}
                    />
                  ))}
                </div>
              </div>
            )}

            {isAnalyzing && (
              <div className="mt-6 p-4 border border-dashed border-blue-300 bg-blue-50 rounded-lg">
                <h3 className="text-lg font-medium text-blue-800 mb-2">Analysis in Progress...</h3>
                <p className="text-sm text-blue-700">Please wait while the AI analyzes the session. This may take a moment.</p>
              </div>
            )}
            {analysisResult && (
              <div className="mt-6 p-4 border border-gray-200 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-lg font-medium">AI Analysis Result</h3>
                  <Button variant="ghost" size="icon" onClick={() => setAnalysisResult(null)}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
                <pre className="bg-gray-50 p-3 rounded text-sm whitespace-pre-wrap font-mono">{analysisResult}</pre>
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
              <Button variant="destructive" onClick={handleResetData} disabled={isResetting}>
                {isResetting ? 'Resetting...' : 'Reset Data'}
              </Button>
            </div>
          </section>

          {/* --- User & Region Section --- */}
          <section>
            <h2 className="text-xl font-semibold mb-3">Context Simulation</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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