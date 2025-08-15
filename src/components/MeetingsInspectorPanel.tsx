import React, { useState } from "react";
import { Plus, ChevronDown, Copy, ExternalLink, ArrowRightToLine, Search, SlidersHorizontal, Video, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const GOTO_GREEN = "#1b8756";

const MOCK_MEETINGS = {
  "Tomorrow": [
    { id: 1, title: 'INBOX - Daily', time: '9:00 AM', duration: '30 min', active: true },
    { id: 2, title: 'Kevyn:Karen - Bi-weekly...', time: '10:00 AM', duration: '30 min' },
    { id: 3, title: 'WhatsApp Calling Spike...', time: '10:00 AM', duration: '1 hr' },
  ],
  "Monday, August 18th, 2025": [
    { id: 4, title: '1:1 Kevyn-Steven', time: '8:15 AM', duration: '45 min' },
  ]
};

const MeetingItem = ({ meeting }: { meeting: typeof MOCK_MEETINGS.Tomorrow[0] }) => (
  <div
    className={`flex items-start gap-3 p-3 rounded-lg ${meeting.active ? 'bg-[#1b8756] text-white' : 'hover:bg-gray-200'}`}
  >
    <Video className={`w-5 h-5 mt-1 flex-shrink-0 ${meeting.active ? 'text-white' : 'text-gray-500'}`} />
    <div className="flex-1">
      <p className={`font-semibold ${meeting.active ? 'text-white' : 'text-black'}`}>{meeting.title}</p>
      <p className={`text-sm ${meeting.active ? 'text-white' : 'text-gray-600'}`}>{meeting.time} | {meeting.duration}</p>
    </div>
  </div>
);

export function MeetingsInspectorPanel() {
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({ "Tomorrow": true, "Monday, August 18th, 2025": true });

  const toggleGroup = (group: string) => {
    setOpenGroups(prev => ({ ...prev, [group]: !prev[group] }));
  };

  return (
    <aside
      className="flex flex-col h-full"
      style={{
        width: "100%",
        maxWidth: 270,
        minWidth: 0,
        background: "#f7f7f7",
        borderRight: "1px solid #e5e7eb",
        boxSizing: "border-box",
      }}
    >
      <div className="px-4 pt-6 pb-2">
        <h2 className="font-bold text-lg mb-4">Meetings</h2>
        <div className="flex">
          <Button className="bg-black text-white font-semibold rounded-l-md rounded-r-none flex-1">
            <Plus className="w-5 h-5 mr-1" />
            Create
          </Button>
          <Button className="bg-black text-white font-semibold rounded-r-md rounded-l-none px-2">
            <ChevronDown className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div className="px-4 py-4">
        <h3 className="text-sm font-semibold text-gray-800 mb-2">My meeting room</h3>
        <div className="flex items-center">
          <Avatar className="w-8 h-8">
            <AvatarImage src="https://randomuser.me/api/portraits/men/32.jpg" />
            <AvatarFallback>KH</AvatarFallback>
          </Avatar>
          <a href="#" className="ml-2 text-sm font-semibold" style={{ color: GOTO_GREEN }}>kevynhale</a>
          <div className="flex-1" />
          <Button variant="ghost" size="icon" className="w-8 h-8">
            <Copy className="w-4 h-4 text-gray-600" />
          </Button>
          <Button variant="ghost" size="icon" className="w-8 h-8">
            <ExternalLink className="w-4 h-4 text-gray-600" />
          </Button>
        </div>
      </div>

      <div className="px-4 pb-4">
        <h3 className="text-sm font-semibold text-gray-800 mb-2">Join a meeting</h3>
        <div className="relative">
          <Input placeholder="Meeting ID or name" className="pr-8" />
          <ArrowRightToLine className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
        </div>
      </div>

      <Tabs defaultValue="upcoming" className="w-full px-4">
        <TabsList className="grid w-full grid-cols-3 bg-transparent p-0 border-b border-gray-300">
          <TabsTrigger value="upcoming" className="data-[state=active]:border-b-2 data-[state=active]:border-black rounded-none data-[state=active]:shadow-none">Upcoming</TabsTrigger>
          <TabsTrigger value="rooms" className="data-[state=active]:border-b-2 data-[state=active]:border-black rounded-none data-[state=active]:shadow-none">Rooms</TabsTrigger>
          <TabsTrigger value="past" className="data-[state=active]:border-b-2 data-[state=active]:border-black rounded-none data-[state=active]:shadow-none">Past</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="px-4 py-4 flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          <Input placeholder="Search" className="pl-8" />
        </div>
        <Button variant="ghost" size="icon">
          <SlidersHorizontal className="w-5 h-5 text-gray-600" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto px-4">
        {Object.entries(MOCK_MEETINGS).map(([group, meetings]) => (
          <div key={group}>
            <button onClick={() => toggleGroup(group)} className="w-full flex items-center text-sm font-semibold text-gray-800 py-2">
              {openGroups[group] ? <ChevronUp className="w-4 h-4 mr-2" /> : <ChevronDown className="w-4 h-4 mr-2" />}
              {group}
            </button>
            {openGroups[group] && (
              <div className="space-y-2">
                {meetings.map(meeting => <MeetingItem key={meeting.id} meeting={meeting} />)}
              </div>
            )}
          </div>
        ))}
      </div>
    </aside>
  );
}