import React from "react";
import { useCall } from "@/context/CallContext";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Phone, PhoneOff, Mic, Pause, ChevronUp } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function formatTime(seconds: number) {
  const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
  const secs = (seconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

export function ActiveCallChip() {
  const { callState, contact, timer, answerCall, endCall } = useCall();

  if (callState === 'idle') {
    return null;
  }

  const renderChipContent = () => {
    switch (callState) {
      case 'incoming':
        return <span className="font-semibold">Incoming call</span>;
      case 'connecting':
        return (
          <>
            <Phone className="w-4 h-4 mr-2" />
            <span className="font-semibold">{contact?.name}</span>
            <span className="ml-auto text-sm opacity-80">Connecting...</span>
          </>
        );
      case 'active':
        return (
          <>
            <Phone className="w-4 h-4 mr-2" />
            <span className="font-semibold">{contact?.name}</span>
            <span className="ml-auto font-mono text-sm">{formatTime(timer)}</span>
          </>
        );
      default:
        return null;
    }
  };

  const renderPopoverContent = () => {
    switch (callState) {
      case 'incoming':
        return (
          <div>
            <div className="flex items-center justify-between px-4 pt-3 pb-2">
              <h3 className="font-semibold">Incoming call</h3>
              <span className="text-xs bg-gray-200 text-gray-700 font-semibold px-2 py-0.5 rounded-full">1</span>
            </div>
            <div className="p-4 bg-gray-50 m-2 rounded-lg">
              <div className="flex items-center gap-3">
                <Avatar className="w-10 h-10">
                  <AvatarFallback className="bg-green-700 text-white">{contact ? getInitials(contact.name) : '?'}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-semibold">{contact?.name}</p>
                  <p className="text-sm text-gray-600">{contact?.number}</p>
                </div>
              </div>
              <div className="flex justify-between mt-4">
                <Button variant="destructive" className="bg-red-600 hover:bg-red-700" onClick={endCall}>
                  <PhoneOff className="w-4 h-4 mr-2" />
                  Decline
                </Button>
                <Button className="bg-green-600 hover:bg-green-700" onClick={answerCall}>
                  <Phone className="w-4 h-4 mr-2" />
                  Answer
                </Button>
              </div>
            </div>
          </div>
        );
      case 'active':
      case 'connecting':
        return (
          <div>
            <div className="flex items-center justify-between px-4 pt-3 pb-2">
              <h3 className="font-semibold">Current call</h3>
              <span className="text-xs bg-gray-200 text-gray-700 font-semibold px-2 py-0.5 rounded-full">1</span>
            </div>
            <div className="p-4 bg-gray-50 m-2 rounded-lg">
              <div className="flex items-center gap-3">
                <Avatar className="w-10 h-10">
                  <AvatarFallback className="bg-green-700 text-white">{contact ? getInitials(contact.name) : '?'}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm text-green-700 font-semibold">{callState === 'active' ? 'Active call' : 'Connecting...'}</p>
                  <p className="text-sm font-semibold text-black">{contact?.name}</p>
                  <p className="text-sm text-gray-600">{contact?.number}</p>
                </div>
                <div className="flex-1 text-right font-mono text-sm">
                  {callState === 'active' && formatTime(timer)}
                </div>
              </div>
              <div className="flex justify-center items-center gap-4 mt-4">
                <Button variant="ghost" size="icon" className="rounded-full bg-gray-200 hover:bg-gray-300">
                  <Pause className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full bg-gray-200 hover:bg-gray-300">
                  <Mic className="w-5 h-5" />
                </Button>
                <Button variant="destructive" size="icon" className="rounded-full bg-red-600 hover:bg-red-700" onClick={endCall}>
                  <PhoneOff className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="default"
          className="flex items-center gap-2 px-3 py-1 h-8 rounded-md text-white transition-all duration-300"
          style={{
            background: callState === 'incoming' ? '#1b8756' : '#1b8756', // Using same green for both for now
            minWidth: callState === 'incoming' ? '140px' : '180px',
          }}
        >
          {renderChipContent()}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 p-0">
        {renderPopoverContent()}
      </PopoverContent>
    </Popover>
  );
}