import React, { useState, useEffect, useRef } from "react";
import { Phone, Mic, PhoneOff, ArrowLeft, Settings2, Video, Plus, Pause, GripHorizontal, User, X, Check, ChevronDown, SlidersHorizontal, PanelLeft, Bell, Volume2 } from "lucide-react";
import { useCall } from "@/hooks/useCall";
import { useAccount } from "@/context/AccountContext";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { useUser } from "@/context/UserContext";
import { AttendantConsole } from "./AttendantConsole";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { formatTime } from "@/lib/utils";
import { AvatarWithPresence } from "./AvatarWithPresence";
import { Presence } from "@/data/initialModel";

// Helper to get initials
function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const DIALPAD = [
  [{ main: "1", sub: "" }, { main: "2", sub: "ABC" }, { main: "3", sub: "DEF" }],
  [{ main: "4", sub: "GHI" }, { main: "5", sub: "JKL" }, { main: "6", sub: "MNO" }],
  [{ main: "7", sub: "PQRS" }, { main: "8", sub: "TUV" }, { main: "9", sub: "WXYZ" }],
  [{ main: "*", sub: "" }, { main: "0", sub: "+" }, { main: "#", sub: "" }],
];

const CALLING_FROM_NUMBERS = [
  { number: "+1 438-700-6367", label: "Jive Test" },
  { number: "(385) 243-1437", label: "" },
];

const GOTO_GREEN = "#1b8756";

const AudioSettingsView = ({ onBack }: { onBack: () => void }) => {
    const { currentUser } = useUser();
    const hasAttendantConsole = currentUser?.capabilities.includes('Attendant Console');

    return (
        <div className="p-6 flex flex-col h-full">
            <div className="flex items-center mb-4 flex-shrink-0">
                <button onClick={onBack} className="mr-2 p-1"><ArrowLeft className="w-5 h-5" /></button>
                <h2 className="text-xl font-bold">Audio</h2>
            </div>
            <div className="flex-1 overflow-y-auto pr-2 space-y-4">
                <div>
                    <label className="text-sm font-medium text-gray-700">Microphone</label>
                    <select className="w-full border border-gray-300 rounded px-3 py-2 mt-1">
                        <option>Default - MacBook Pro Microphone</option>
                    </select>
                </div>
                <div>
                    <label className="text-sm font-medium text-gray-700">Speaker</label>
                    <select className="w-full border border-gray-300 rounded px-3 py-2 mt-1">
                        <option>Default - MacBook Pro Speakers</option>
                    </select>
                </div>
                <div>
                    <label className="text-sm font-medium text-gray-700">Ringer</label>
                    <select className="w-full border border-gray-300 rounded px-3 py-2 mt-1">
                        <option>Default - MacBook Pro Speakers</option>
                    </select>
                </div>
                {hasAttendantConsole && (
                    <div className="mt-8 pt-6 border-t">
                        <h3 className="text-lg font-bold mb-4">Attendant console</h3>
                        <div className="space-y-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <label className="font-medium">Drag and drop</label>
                                    <p className="text-sm text-gray-500">Transfer, park, or pick up calls using drag and drop.</p>
                                </div>
                                <Switch defaultChecked />
                            </div>
                            <div>
                                <label className="text-sm font-medium">Transfer type</label>
                                <select className="w-full border border-gray-300 rounded px-3 py-2 mt-1">
                                    <option>Direct transfer</option>
                                    <option>Warm transfer</option>
                                    <option>Send to voicemail</option>
                                </select>
                                <p className="text-xs text-gray-500 mt-1">Select a transfer type for drag and drop</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

const Header = ({ onAudioSettings, onWindowOptions, hasAttendantConsole, isConsoleOpen, onConsoleClose }: { onAudioSettings: () => void; onWindowOptions: () => void; hasAttendantConsole?: boolean; isConsoleOpen: boolean; onConsoleClose: () => void; }) => (
  <div className="flex items-center justify-end p-1 bg-white h-8 border-b border-gray-200">
    <Popover>
      <PopoverTrigger asChild>
        <button className="p-1 hover:bg-gray-200 rounded"><PanelLeft className="w-4 h-4" /></button>
      </PopoverTrigger>
      <PopoverContent className="w-56 p-1 z-[110]">
        {hasAttendantConsole && isConsoleOpen ? (
          <button className="w-full text-left p-2 hover:bg-gray-100 rounded text-sm" onClick={onConsoleClose}>
            Close attendant console
          </button>
        ) : (
          <>
            {hasAttendantConsole && (
              <>
                <button className="w-full text-left p-2 hover:bg-gray-100 rounded text-sm" onClick={onWindowOptions}>
                  Open attendant console
                </button>
                <div className="border-t my-1" />
              </>
            )}
            <div className="text-xs text-gray-500 px-2 py-1">Window options</div>
            <button className="w-full text-left p-2 hover:bg-gray-100 rounded text-sm">Mini</button>
            <button className="w-full text-left p-2 hover:bg-gray-100 rounded text-sm flex items-center justify-between">Default <Check className="w-4 h-4" /></button>
            <button className="w-full text-left p-2 hover:bg-gray-100 rounded text-sm">Sidecar</button>
            <div className="border-t my-1" />
            <button className="w-full text-left p-2 hover:bg-gray-100 rounded text-sm">Dock window in app</button>
          </>
        )}
      </PopoverContent>
    </Popover>
    <button className="p-1 hover:bg-gray-200 rounded" onClick={onAudioSettings}><SlidersHorizontal className="w-4 h-4" /></button>
  </div>
);

const DialView = ({ onDial, onSwitchToCallView, callState, contact, timer }: { onDial: (contact: { name: string, number: string, avatar?: string, presence?: Presence }) => void; onSwitchToCallView: () => void; callState: 'idle' | 'incoming' | 'connecting' | 'active'; contact: { name: string, number: string, avatar?: string } | null; timer: number; }) => {
  const [input, setInput] = useState("");
  const [selectedContact, setSelectedContact] = useState<{ name: string, number: string, avatar?: string, presence?: Presence } | null>(null);
  const { data } = useAccount();
  const [callingFrom, setCallingFrom] = useState(CALLING_FROM_NUMBERS[0].number);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const searchResults = (data.users || []).filter(u => 
    u.name.toLowerCase().includes(input.toLowerCase()) || 
    (u.extension && u.extension.includes(input))
  ).slice(0, 6);

  const handleDial = () => {
    if (selectedContact) {
      onDial(selectedContact);
    } else if (input) {
      onDial({ name: input, number: input });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
    if (e.target.value) {
      setIsSearchOpen(true);
    } else {
      setIsSearchOpen(false);
    }
  };

  const showBanner = callState === 'connecting' || callState === 'active';

  return (
    <div className="relative flex flex-col h-full">
      {showBanner && (
        <div className="absolute top-0 left-0 right-0 p-2 z-10">
          <button
            onClick={onSwitchToCallView}
            className={`w-full flex items-center p-2 rounded-md text-sm font-semibold transition-colors ${
              callState === 'active'
                ? 'bg-green-600 text-white hover:bg-green-700'
                : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
            }`}
          >
            <Phone className="w-4 h-4 mr-2" />
            {callState === 'active' ? (
              <>
                <span className="truncate">{contact?.name}</span>
                <span className="ml-auto font-mono">{formatTime(timer)}</span>
              </>
            ) : (
              <span>Calling...</span>
            )}
          </button>
        </div>
      )}
      <div className={`flex flex-col h-full p-6 overflow-y-auto ${showBanner ? 'pt-16' : ''}`}>
        <h2 className="text-xl font-bold mb-4">Dial</h2>
        
        {selectedContact ? (
          <div className="flex items-center p-2 border rounded-lg mb-4">
            <Avatar className="w-8 h-8 mr-2"><AvatarImage src={selectedContact.avatar} /><AvatarFallback className="bg-green-700 text-white">{getInitials(selectedContact.name)}</AvatarFallback></Avatar>
            <div className="flex-1">
              <div className="font-semibold">{selectedContact.name}</div>
              <div className="text-sm text-gray-500">Other: {selectedContact.number}</div>
            </div>
            <button onClick={() => setSelectedContact(null)}><X className="w-4 h-4" /></button>
          </div>
        ) : (
          <div className="relative">
            <Input
              className="w-full border border-gray-300 rounded px-3 py-2 mb-4 text-base focus:outline-none focus:ring-2 focus:ring-blue-200"
              placeholder="Enter a name or number"
              value={input}
              onChange={handleInputChange}
            />
            {isSearchOpen && searchResults.length > 0 && (
              <div className="absolute top-full -mt-3 w-full bg-white border rounded-b-lg shadow-lg z-10">
                <div className="text-xs text-gray-500 px-3 pt-2">Search results</div>
                {searchResults.map(user => (
                  <button key={user.id} className="w-full text-left flex items-center gap-3 p-3 hover:bg-gray-100" onClick={() => {
                    setSelectedContact({ name: user.name, number: user.extension, avatar: user.avatar, presence: user.presence });
                    setInput("");
                    setIsSearchOpen(false);
                  }}>
                    <AvatarWithPresence
                      src={user.avatar}
                      fallback={getInitials(user.name)}
                      presence={user.presence}
                      className="w-8 h-8"
                      fallbackClassName="bg-green-700 text-white"
                    />
                    <div>
                      <div className="font-medium">{user.name}</div>
                      <div className="text-sm text-gray-500">{user.extension}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="mb-4 text-sm text-gray-700 font-medium flex items-center justify-center gap-2">
          <span>Calling from</span>
          <Popover>
            <PopoverTrigger asChild>
              <button className="font-semibold text-black px-2 py-1 rounded hover:bg-gray-100 flex items-center">
                {callingFrom}
                <ChevronDown className="w-4 h-4 ml-1" />
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-64 p-0 z-[110]">
              <div className="p-2 text-sm text-gray-500">Phone number for outgoing calls</div>
              {CALLING_FROM_NUMBERS.map(item => (
                <button key={item.number} className="w-full text-left flex items-center gap-3 p-3 hover:bg-gray-100" onClick={() => setCallingFrom(item.number)}>
                  <div className="w-5">{callingFrom === item.number && <Check className="w-4 h-4 text-green-600" />}</div>
                  <div>
                    <div>{item.number}</div>
                    {item.label && <div className="text-xs text-gray-500">{item.label}</div>}
                  </div>
                </button>
              ))}
              <div className="border-t my-1" />
              <button className="w-full text-left p-3 hover:bg-gray-100">Hide caller ID</button>
              <button className="w-full text-left p-3 hover:bg-gray-100">Local dialing</button>
            </PopoverContent>
          </Popover>
        </div>

        <div className="flex flex-col items-center mb-4">
          {DIALPAD.map((row, i) => (
            <div key={i} className="flex w-full justify-center mb-1">
              {row.map((btn) => (
                <button key={btn.main} className="flex flex-col items-center justify-center w-[68px] h-12 rounded text-black font-bold text-2xl hover:bg-gray-100 transition" onClick={() => { setInput(prev => prev + btn.main); setIsSearchOpen(false); }}>
                  <span>{btn.main}</span>
                  {btn.sub && <span className="text-xs font-normal text-gray-500 -mt-1">{btn.sub}</span>}
                </button>
              ))}
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center mt-4">
          <button className="w-12 h-12 rounded-full flex items-center justify-center text-white disabled:bg-gray-200 disabled:text-gray-400" style={{ backgroundColor: (!input && !selectedContact) ? '#e0e0e0' : GOTO_GREEN }} onClick={handleDial} disabled={!input && !selectedContact}>
            <Phone className="w-6 h-6" />
          </button>
          <span className="text-base text-gray-500 font-medium mt-1">Call</span>
        </div>
      </div>
    </div>
  );
};

const CallView = ({ onHangup, onBack, onPark }: { onHangup: () => void; onBack: () => void; onPark: () => void; }) => {
  const { callState, contact, timer } = useCall();

  const callControls = [
    { label: "Mute", icon: Mic },
    { label: "Transfer", icon: Phone },
    { label: "Dialpad", icon: GripHorizontal },
    { label: "Add", icon: Plus },
    { label: "Hold", icon: Pause },
    { label: "Park", icon: Phone, action: onPark },
  ];

  return (
    <div className="flex flex-col h-full p-6 items-center">
      <div className="w-full flex justify-start">
        <button onClick={onBack}><ArrowLeft className="w-5 h-5" /></button>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center">
        <Avatar className="w-24 h-24 mb-4">
          <AvatarImage src={contact?.avatar} />
          <AvatarFallback className="text-4xl bg-gray-200">{contact ? getInitials(contact.name) : '?'}</AvatarFallback>
        </Avatar>
        <h2 className="text-2xl font-bold">{contact?.name}</h2>
        <p className="text-gray-500 mb-4">{contact?.number}</p>
        <div className="px-4 py-1 bg-gray-100 rounded-full text-sm font-mono">
          {callState === 'active' ? formatTime(timer) : '...'}
        </div>
        <div className="grid grid-cols-3 gap-x-8 gap-y-6 mt-8">
          {callControls.map(control => (
            <div key={control.label} className="flex flex-col items-center">
              <button className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center" onClick={control.action}>
                <control.icon className="w-6 h-6" />
              </button>
              <span className="mt-1 text-sm">{control.label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col items-center">
        <button className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center text-white" onClick={onHangup}>
          <PhoneOff className="w-6 h-6" />
        </button>
        <span className="text-base text-gray-500 font-medium mt-1">Hang up</span>
      </div>
    </div>
  );
};

const ParkView = ({ onBack, onParkCall }: { onBack: () => void; onParkCall: (spot: string) => void; }) => {
    const { contact, timer } = useCall();
    const [selectedSpot, setSelectedSpot] = useState('Spot 1');

    return (
        <div className="flex flex-col h-full p-6">
            <div className="w-full flex items-center mb-4">
                <button onClick={onBack}><ArrowLeft className="w-5 h-5 mr-2" /></button>
                <h2 className="text-xl font-bold">Call to Park</h2>
            </div>
            <div className="bg-green-50 p-3 rounded-lg flex items-center mb-4">
                <Avatar className="w-10 h-10 mr-3"><AvatarFallback className="bg-green-700 text-white">{contact ? getInitials(contact.name) : '?'}</AvatarFallback></Avatar>
                <div>
                    <div className="font-semibold">Active call</div>
                    <div className="text-sm">{contact?.name}</div>
                </div>
                <div className="ml-auto font-mono">{formatTime(timer)}</div>
            </div>
            <div className="flex-1">
                <h3 className="font-semibold mb-2">Where do you want to park this call?</h3>
                <div className="space-y-2 mb-4">
                    <label className="flex items-center"><input type="radio" name="park-type" className="mr-2" defaultChecked /> Preset parking spots</label>
                    <div className="grid grid-cols-3 gap-2 pl-6">
                        {['Spot 1', 'Spot 2', 'Spot 3', 'Spot 4', 'Spot 5', 'Spot 6'].map(spot => (
                            <button key={spot} className={`p-2 border rounded-md text-sm ${selectedSpot === spot ? 'bg-blue-100 border-blue-500' : ''}`} onClick={() => setSelectedSpot(spot)}>{spot}</button>
                        ))}
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="flex items-center"><input type="radio" name="park-type" className="mr-2" /> Custom parking spots</label>
                    <Input type="text" placeholder="Custom parking spots" className="w-full border rounded-md p-2 pl-6" />
                </div>
            </div>
            <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={onBack}>Cancel</Button>
                <Button onClick={() => onParkCall(selectedSpot)}>Park call</Button>
            </div>
        </div>
    );
};

export function SoftphoneOverlay({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { callState, contact, timer, startCall, endCall, parkCall } = useCall();
  const { currentUser } = useUser();
  const [view, setView] = useState<'dial' | 'call' | 'audioSettings' | 'park'>('dial');
  const [position, setPosition] = useState({ x: window.innerWidth - 400, y: 100 });
  const dragStartPos = useRef({ x: 0, y: 0 });
  const dragStartOffset = useRef({ x: 0, y: 0 });
  const isDragging = useRef(false);
  const [isConsoleOpen, setIsConsoleOpen] = useState(false);

  const hasAttendantConsole = currentUser?.capabilities.includes('Attendant Console');

  useEffect(() => {
    if (callState === 'connecting' || callState === 'active') {
      setView('call');
    } else {
      setView('dial');
    }
  }, [callState]);

  const handleDial = (contactToCall: { name: string, number: string, avatar?: string, presence?: Presence }) => {
    startCall(contactToCall);
  };

  const handleHangup = () => {
    endCall();
  };

  const handleParkCall = (spot: string) => {
    if (contact) {
      parkCall(contact, timer, currentUser?.name || 'Unknown');
      setView('dial');
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    isDragging.current = true;
    dragStartPos.current = { x: e.clientX, y: e.clientY };
    dragStartOffset.current = { x: position.x, y: position.y };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging.current) return;
    const dx = e.clientX - dragStartPos.current.x;
    const dy = e.clientY - dragStartPos.current.y;
    setPosition({
      x: dragStartOffset.current.x + dx,
      y: dragStartOffset.current.y + dy,
    });
  };

  const handleMouseUp = () => {
    isDragging.current = false;
    window.removeEventListener('mousemove', handleMouseMove);
    window.removeEventListener('mouseup', handleMouseUp);
  };

  if (!isOpen) return null;

  const renderContent = () => {
    switch (view) {
      case 'dial':
        return <DialView onDial={handleDial} onSwitchToCallView={() => setView('call')} callState={callState} contact={contact} timer={timer} />;
      case 'call':
        return <CallView onHangup={handleHangup} onBack={() => setView('dial')} onPark={() => setView('park')} />;
      case 'audioSettings':
        return <AudioSettingsView onBack={() => setView('dial')} />;
      case 'park':
        return <ParkView onBack={() => setView('call')} onParkCall={handleParkCall} />;
      default:
        return null;
    }
  };

  return (
    <div
      className="fixed z-[100] bg-gray-100 rounded-lg shadow-lg border border-gray-200 flex transition-all duration-300"
      style={{
        height: '740px',
        top: position.y,
        left: position.x,
        width: isConsoleOpen ? '1200px' : '360px',
        maxWidth: '1200px',
        transform: isConsoleOpen ? `translateX(-${1200-360}px)` : 'translateX(0)',
      }}
    >
      <div className="w-full flex flex-col">
        <div
          className="flex items-center justify-between p-1 bg-gray-100 border-b border-gray-200 cursor-move h-8"
          onMouseDown={handleMouseDown}
        >
          <div className="flex items-center gap-1.5 pl-2">
            <button onClick={onClose} className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600"></button>
            <button className="w-3 h-3 rounded-full bg-yellow-400 hover:bg-yellow-500"></button>
            <button className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600"></button>
          </div>
          <div className="text-xs text-gray-500"></div>
          <div className="flex items-center">
          </div>
        </div>
        <div className="flex-1 flex">
          {isConsoleOpen && (
            <div className="flex-1 border-r">
              <AttendantConsole />
            </div>
          )}
          <div className="w-[360px] flex flex-col bg-white flex-shrink-0">
            <Header onAudioSettings={() => setView('audioSettings')} onWindowOptions={() => setIsConsoleOpen(true)} hasAttendantConsole={hasAttendantConsole} isConsoleOpen={isConsoleOpen} onConsoleClose={() => setIsConsoleOpen(false)} />
            <div className="h-[calc(100%-2rem)]">
              {renderContent()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}