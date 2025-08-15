import React, { useState } from "react";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { ChevronDown, Check, Search, User, Users, Inbox as InboxIcon, Phone, MessageCircle, Plus } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useUser } from "@/context/UserContext";
import { useAccount } from "@/context/AccountContext";
import { useTranslation } from "react-i18next";

// Helper to get initials
function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function StatusFilter({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const { t } = useTranslation();
  const STATUS_OPTIONS = [
    { key: "all", label: t('inbox.filters.all') },
    { key: "unread", label: t('inbox.filters.unread'), unread: 8 },
    { key: "awaiting-team", label: t('inbox.filters.awaitingTeam') },
    { key: "awaiting-contact", label: t('inbox.filters.awaitingContact') },
  ];

  const selectedOption = STATUS_OPTIONS.find(o => o.key === value);
  const selectedLabel = selectedOption?.label || t('inbox.filters.all');
  const unreadCount = selectedOption?.unread;
  const isSet = value !== 'all';

  const buttonStyle: React.CSSProperties = {
    fontSize: 13,
    fontWeight: 500,
    padding: "3px 14px",
    border: "none",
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
          <div className="px-4 py-2 text-sm font-semibold">{t('inbox.filters.status')}</div>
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
  const { t } = useTranslation();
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
    border: "none",
    background: isSet ? "#eaf4ef" : "#fff",
    color: isSet ? "#374151" : "#111827",
  };

  const label = value.length > 0 ? t('inbox.filters.teamMembersCount', { count: value.length }) : t('inbox.filters.teamMembers');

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
              <h4 className="font-semibold">{t('inbox.filters.filteringByTeam')}</h4>
              <p className="text-sm text-gray-600">{t('inbox.filters.filteringByTeamDesc')}</p>
            </div>
          </div>
          <button className="flex items-center w-full px-2 py-1.5 hover:bg-gray-100 rounded" onClick={() => onChange([])}>
            <span className="w-6">{value.length === 0 && <Check className="w-4 h-4" />}</span>
            {t('inbox.filters.anyTeamMember')}
          </button>
        </div>
        <div className="border-t border-gray-200 p-4">
          <div className="relative mb-2">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input placeholder={t('inbox.filters.enterName')} className="w-full pl-8 pr-2 py-1 border border-gray-300 rounded" />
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
            {t('inbox.filters.showSelectedOnly')}
          </label>
        </div>
      </PopoverContent>
    </Popover>
  );
}

// --- Inbox Filter ---
function InboxFilter({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const { t } = useTranslation();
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
    border: "none",
    background: isSet ? "#eaf4ef" : "#fff",
    color: isSet ? "#374151" : "#111827",
  };

  const selectedInbox = value.length === 1 ? inboxes.find((i: any) => i.id.toString() === value[0]) : null;
  const label = selectedInbox ? selectedInbox.name : (value.length > 0 ? t('inbox.filters.inboxCount', { count: value.length }) : t('inbox.filters.inbox'));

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
            {t('inbox.filters.anyInbox')}
          </button>
        </div>
        <div className="border-t border-gray-200 p-4">
          <div className="relative mb-2">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input placeholder={t('inbox.filters.searchInboxes')} className="w-full pl-8 pr-2 py-1 border border-gray-300 rounded" />
          </div>
          <div className="flex items-center justify-between mb-2">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" className="w-4 h-4" />
              {t('inbox.filters.inboxes')}
            </label>
            <button className="text-sm text-green-600" onClick={() => setShowChannels(s => !s)}>
              {showChannels ? t('inbox.filters.hideChannels') : t('inbox.filters.showChannels')}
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
            {t('inbox.filters.showSelectedOnly')}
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
  showStatusFilter = true,
  showAddFilter = true,
}: {
  status: string;
  setStatus: (s: string) => void;
  team: string[];
  setTeam: (t: string[]) => void;
  inbox: string[];
  setInbox: (i: string[]) => void;
  showStatusFilter?: boolean;
  showAddFilter?: boolean;
}) {
  const { t } = useTranslation();
  return (
    <>
      {showStatusFilter && <StatusFilter value={status} onChange={setStatus} />}
      <TeamFilter value={team} onChange={setTeam} />
      <InboxFilter value={inbox} onChange={setInbox} />
      {showAddFilter && (
        <Popover>
          <PopoverTrigger asChild>
            <button
              className="flex items-center gap-1 rounded-full bg-white text-black hover:bg-gray-100 transition-colors"
              style={{ fontSize: 13, fontWeight: 500, padding: "3px 14px", border: "none" }}
            >
              <Plus className="w-4 h-4" />
              {t('inbox.filters.filter')}
            </button>
          </PopoverTrigger>
          <PopoverContent align="start" className="p-1 w-48">
            {!showStatusFilter && <button className="w-full text-left px-2 py-1.5 hover:bg-gray-100 rounded" onClick={() => {}}>{t('inbox.filters.status')}</button>}
          </PopoverContent>
        </Popover>
      )}
    </>
  );
}