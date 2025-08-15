import React, { useState } from "react";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { ChevronDown, Check, Search, User, Users, Inbox as InboxIcon, Phone, MessageCircle } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useUser } from "@/context/UserContext";
import { useAccount } from "@/context/AccountContext";

// Helper to get initials
function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

// --- Status Filter ---
const STATUS_OPTIONS = [
  { key: "all", label: "All" },
  { key: "unread", label: "Unread", unread: 8 },
  { key: "awaiting-team", label: "Awaiting team reply" },
  { key: "awaiting-contact", label: "Awaiting contact reply" },
];

function StatusFilter({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const selectedLabel = STATUS_OPTIONS.find(o => o.key === value)?.label || "All";
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          className="flex items-center gap-1 rounded-full bg-white text-gray-700 hover:bg-gray-100 transition-colors"
          style={{ fontSize: 13, fontWeight: 500, padding: "3px 14px", border: "none" }}
        >
          {selectedLabel}
          <ChevronDown className="w-4 h-4 ml-1" />
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="p-0 w-64">
        <div className="py-1">
          <div className="px-4 py-2 text-sm font-semibold">Status</div>
          {STATUS_OPTIONS.map(opt => (
            <button
              key={opt.key}
              className="w-full text-left flex items-center px-4 py-2 text-base hover:bg-gray-100"
              onClick={() => onChange(opt.key)}
            >
              <span className="w-6">{value === opt.key && <Check className="w-4 h-4" />}</span>
              <span className="flex-1">{opt.label}</span>
              {opt.unread && (
                <span className="px-2 py-0.5 rounded-full bg-green-600 text-white text-xs font-bold">{opt.unread}</span>
              )}
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}

// --- Team Filter ---
function TeamFilter({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const { currentUser } = useUser();
  const { data } = useAccount();
  const teamMembers = data.users.slice(0, 10); // Demo data

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          className="flex items-center gap-1 rounded-full bg-white text-gray-700 hover:bg-gray-100 transition-colors"
          style={{ fontSize: 13, fontWeight: 500, padding: "3px 14px", border: "none" }}
        >
          Team members
          <ChevronDown className="w-4 h-4 ml-1" />
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="p-0 w-80">
        <div className="p-4">
          <div className="flex items-center gap-2 bg-green-50 p-3 rounded-md mb-4">
            <Users className="w-6 h-6 text-green-700" />
            <div>
              <h4 className="font-semibold">Filtering by team members</h4>
              <p className="text-sm text-gray-600">See someone's workload, including conversations they've replied to and any waiting to be picked up.</p>
            </div>
          </div>
          <button className="flex items-center w-full px-2 py-1.5 hover:bg-gray-100 rounded">
            <span className="w-6"><Check className="w-4 h-4" /></span>
            Any team member
          </button>
        </div>
        <div className="border-t border-gray-200 p-4">
          <div className="relative mb-2">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input placeholder="Enter a name" className="w-full pl-8 pr-2 py-1 border border-gray-300 rounded" />
          </div>
          <div className="max-h-60 overflow-y-auto">
            {teamMembers.map(member => (
              <div key={member.id} className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded">
                <input type="checkbox" className="w-4 h-4" />
                <Avatar className="w-6 h-6">
                  <AvatarImage src={member.avatar} />
                  <AvatarFallback>{getInitials(member.name)}</AvatarFallback>
                </Avatar>
                <span>{member.name} {member.id === currentUser?.id ? '(me)' : ''}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="border-t border-gray-200 p-4 flex items-center justify-between">
          <label htmlFor="show-selected-team" className="flex items-center gap-2 text-sm">
            <input type="checkbox" id="show-selected-team" className="w-4 h-4" />
            Show selected only
          </label>
        </div>
      </PopoverContent>
    </Popover>
  );
}

// --- Inbox Filter ---
function InboxFilter({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const { data } = useAccount();
  const inboxes = data.inboxes;
  const [showChannels, setShowChannels] = useState(false);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          className="flex items-center gap-1 rounded-full bg-white text-gray-700 hover:bg-gray-100 transition-colors"
          style={{ fontSize: 13, fontWeight: 500, padding: "3px 14px", border: "none" }}
        >
          Inbox
          <ChevronDown className="w-4 h-4 ml-1" />
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="p-0 w-80">
        <div className="p-4">
          <button className="flex items-center w-full px-2 py-1.5 hover:bg-gray-100 rounded">
            <span className="w-6"><Check className="w-4 h-4" /></span>
            Any inbox or channel
          </button>
        </div>
        <div className="border-t border-gray-200 p-4">
          <div className="relative mb-2">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input placeholder="Search inboxes" className="w-full pl-8 pr-2 py-1 border border-gray-300 rounded" />
          </div>
          <div className="flex items-center justify-between mb-2">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" className="w-4 h-4" />
              Inboxes
            </label>
            <button className="text-sm text-green-600" onClick={() => setShowChannels(s => !s)}>
              {showChannels ? 'Hide channels' : 'Show channels'}
            </button>
          </div>
          <div className="max-h-60 overflow-y-auto">
            {inboxes.map(inbox => (
              <div key={inbox.id}>
                <div className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded">
                  <input type="checkbox" className="w-4 h-4" />
                  <InboxIcon className="w-4 h-4 text-gray-500" />
                  <span>{inbox.name}</span>
                </div>
                {showChannels && inbox.channels.map((channel: any) => (
                  <div key={channel.number} className="flex items-center gap-2 p-2 pl-10 hover:bg-gray-100 rounded">
                    <input type="checkbox" className="w-4 h-4" />
                    {channel.type === 'phone' && <Phone className="w-4 h-4 text-gray-500" />}
                    {channel.type === 'whatsapp' && <MessageCircle className="w-4 h-4 text-gray-500" />}
                    <span>{channel.number}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="border-t border-gray-200 p-4 flex items-center justify-between">
          <label htmlFor="show-selected-inbox" className="flex items-center gap-2 text-sm">
            <input type="checkbox" id="show-selected-inbox" className="w-4 h-4" />
            Show selected only
          </label>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export function ConversationFilters() {
  const [status, setStatus] = useState("all");
  const [team, setTeam] = useState([]);
  const [inbox, setInbox] = useState([]);

  return (
    <>
      <StatusFilter value={status} onChange={setStatus} />
      <TeamFilter value={team} onChange={setTeam} />
      <InboxFilter value={inbox} onChange={setInbox} />
    </>
  );
}