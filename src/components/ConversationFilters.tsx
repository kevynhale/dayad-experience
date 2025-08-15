import React, { useState } from "react";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { ChevronDown, Check, Search, User, Users, Inbox as InboxIcon, Phone, MessageCircle, Plus } from "lucide-react";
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
  const selectedOption = STATUS_OPTIONS.find(o => o.key === value);
  const selectedLabel = selectedOption?.label || "All";
  const unreadCount = selectedOption?.unread;
  const isSet = value !== 'all';

  const buttonStyle: React.CSSProperties = {
    fontSize: 13,
    fontWeight: 500,
    padding: "3px 14px",
    border: isSet ? "1px solid #d1e0da" : "1px solid #d1d5db",
    background: isSet ? "#eaf4ef" : "#fff",
    color: isSet ? "#374151" : "#111827",
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          className="flex items-center gap-1 rounded-full text-gray-800 hover:bg-gray-200 transition-colors"
          style={buttonStyle}
        >
          {selectedLabel}
          {unreadCount && (
            <span className="ml-1 flex items-center justify-center rounded-full font-bold"
              style={{
                minWidth: 18, height: 18, fontSize: 11, background: '#1b8756', color: '#fff', padding: '0 4px'
              }}
            >
              {unreadCount}
            </span>
          )}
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
  
  const userInboxes = data.inboxes.filter((inbox: any) => 
    inbox.team.some((member: any) => member.id === currentUser?.id)
  );
  const teamMembers = [...new Map(userInboxes.flatMap((inbox: any) => inbox.team).map((item: any) => [item['id'], item])).values()];

  const isSet = value.length > 0;
  const buttonStyle: React.CSSProperties = {
    fontSize: 13,
    fontWeight: 500,
    padding: "3px 14px",
    border: isSet ? "1px solid #d1e0da" : "1px solid #d1d5db",
    background: isSet ? "#eaf4ef" : "#fff",
    color: isSet ? "#374151" : "#111827",
  };

  const label = value.length > 0 ? `Team members (${value.length})` : "Team members";

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          className="flex items-center gap-1 rounded-full text-gray-800 hover:bg-gray-200 transition-colors"
          style={buttonStyle}
        >
          {label}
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
          <button className="flex items-center w-full px-2 py-1.5 hover:bg-gray-100 rounded" onClick={() => onChange([])}>
            <span className="w-6">{value.length === 0 && <Check className="w-4 h-4" />}</span>
            Any team member
          </button>
        </div>
        <div className="border-t border-gray-200 p-4">
          <div className="relative mb-2">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input placeholder="Enter a name" className="w-full pl-8 pr-2 py-1 border border-gray-300 rounded" />
          </div>
          <div className="max-h-60 overflow-y-auto">
            {teamMembers.map((member: any) => (
              <div key={member.id} className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded">
                <input type="checkbox" className="w-4 h-4" checked={value.includes(member.id.toString())} onChange={() => {
                  const newTeam = value.includes(member.id.toString())
                    ? value.filter(id => id !== member.id.toString())
                    : [...value, member.id.toString()];
                  onChange(newTeam);
                }} />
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
  const { currentUser } = useUser();
  const { data } = useAccount();
  const inboxes = data.inboxes.filter((inbox: any) => 
    inbox.team.some((member: any) => member.id === currentUser?.id)
  );
  const [showChannels, setShowChannels] = useState(false);

  const isSet = value.length > 0;
  const buttonStyle: React.CSSProperties = {
    fontSize: 13,
    fontWeight: 500,
    padding: "3px 14px",
    border: isSet ? "1px solid #d1e0da" : "1px solid #d1d5db",
    background: isSet ? "#eaf4ef" : "#fff",
    color: isSet ? "#374151" : "#111827",
  };

  const selectedInbox = value.length === 1 ? inboxes.find((i: any) => i.id.toString() === value[0]) : null;
  const label = selectedInbox ? selectedInbox.name : (value.length > 0 ? `Inbox (${value.length})` : "Inbox");

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          className="flex items-center gap-1 rounded-full text-gray-800 hover:bg-gray-200 transition-colors"
          style={buttonStyle}
        >
          {selectedInbox && <InboxIcon className="w-4 h-4" />}
          {label}
          <ChevronDown className="w-4 h-4 ml-1" />
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="p-0 w-80">
        <div className="p-4">
          <button className="flex items-center w-full px-2 py-1.5 hover:bg-gray-100 rounded" onClick={() => onChange([])}>
            <span className="w-6">{value.length === 0 && <Check className="w-4 h-4" />}</span>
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
            {inboxes.map((inbox: any) => (
              <div key={inbox.id}>
                <div className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded">
                  <input type="checkbox" className="w-4 h-4" checked={value.includes(inbox.id.toString())} onChange={() => {
                    const newInbox = value.includes(inbox.id.toString())
                      ? value.filter(id => id !== inbox.id.toString())
                      : [...value, inbox.id.toString()];
                    onChange(newInbox);
                  }} />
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

export function ConversationFilters({
  status,
  setStatus,
  team,
  setTeam,
  inbox,
  setInbox,
}: {
  status: string;
  setStatus: (s: string) => void;
  team: string[];
  setTeam: (t: string[]) => void;
  inbox: string[];
  setInbox: (i: string[]) => void;
}) {
  const [availableFilters, setAvailableFilters] = useState(['status', 'team', 'inbox']);

  const addFilter = (filter: string) => {
    if (!availableFilters.includes(filter)) {
      setAvailableFilters([...availableFilters, filter]);
    }
  };

  return (
    <>
      {availableFilters.includes('status') && <StatusFilter value={status} onChange={setStatus} />}
      {availableFilters.includes('team') && <TeamFilter value={team} onChange={setTeam} />}
      {availableFilters.includes('inbox') && <InboxFilter value={inbox} onChange={setInbox} />}
      <Popover>
        <PopoverTrigger asChild>
          <button
            className="flex items-center gap-1 rounded-full bg-white text-black hover:bg-gray-100 transition-colors"
            style={{ fontSize: 13, fontWeight: 500, padding: "3px 14px", border: "1px solid #d1d5db" }}
          >
            <Plus className="w-4 h-4" />
            Filter
          </button>
        </PopoverTrigger>
        <PopoverContent align="start" className="p-1 w-48">
          {!availableFilters.includes('status') && <button className="w-full text-left px-2 py-1.5 hover:bg-gray-100 rounded" onClick={() => addFilter('status')}>Status</button>}
          {!availableFilters.includes('team') && <button className="w-full text-left px-2 py-1.5 hover:bg-gray-100 rounded" onClick={() => addFilter('team')}>Team members</button>}
          {!availableFilters.includes('inbox') && <button className="w-full text-left px-2 py-1.5 hover:bg-gray-100 rounded" onClick={() => addFilter('inbox')}>Inbox</button>}
        </PopoverContent>
      </Popover>
    </>
  );
}