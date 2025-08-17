import React, { useState } from 'react';
import { Search, Users, MoreVertical, Maximize, Pencil, ChevronDown, Phone, MessageSquare, User as UserIcon, Star, Minimize2 } from 'lucide-react';
import { AvatarWithPresence } from './AvatarWithPresence';
import { useCall } from '@/hooks/useCall';
import { useAccount } from '@/context/AccountContext';
import { useUser } from '@/context/UserContext';
import { Button } from '@/components/ui/button';
import { GridIcon } from './icons/GridIcon';
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { formatTime } from '@/lib/utils';
import { PresenceIndicator } from './PresenceIndicator';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/components/ui/resizable";
import { useContainerWidth } from '@/hooks/use-container-width';

function getInitials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
}

const GOTO_GREEN = "#1b8756";

const filterButtonBaseStyle: React.CSSProperties = {
    fontFamily: 'Arial, sans-serif',
    fontSize: '13.3333px',
    fontWeight: 400,
};

const ContactActions = ({ contact, onToggleFavorite }: { contact: any, onToggleFavorite: (contactId: string) => void; }) => {
    const { startCall } = useCall();

    return (
        <div className="flex items-center gap-2">
            <Button size="icon" className="w-8 h-8 rounded-full" style={{ backgroundColor: GOTO_GREEN }} onClick={() => startCall({ name: contact.name, number: contact.phone, avatar: contact.avatar, presence: contact.presence })}>
                <Phone className="w-4 h-4 text-white" />
            </Button>
            <Popover>
                <PopoverTrigger asChild>
                    <Button variant="ghost" size="icon" className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300">
                        <MoreVertical className="w-4 h-4" />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-60 p-2 z-[110]">
                    <div className="font-semibold px-2 py-1">{contact.name}</div>
                    <div className="border-t my-1" />
                    <button className="w-full text-left flex items-center gap-2 p-2 rounded hover:bg-gray-100 text-sm">
                        <MessageSquare className="w-4 h-4" /> Send a message
                    </button>
                    <div className="border-t my-1" />
                    <button className="w-full text-left flex items-center gap-2 p-2 rounded hover:bg-gray-100 text-sm">
                        <UserIcon className="w-4 h-4" /> View contact information
                    </button>
                    <button className="w-full text-left flex items-center gap-2 p-2 rounded hover:bg-gray-100 text-sm" onClick={() => onToggleFavorite(contact.id)}>
                        <Star className={`w-4 h-4 ${contact.favorite ? 'text-yellow-500 fill-current' : ''}`} /> {contact.favorite ? 'Remove from favorites' : 'Add to favorites'}
                    </button>
                </PopoverContent>
            </Popover>
        </div>
    );
};

const DirectoryPanel = () => {
    const { ref, width } = useContainerWidth<HTMLDivElement>();
    const [activeFilter, setActiveFilter] = useState<string>('Contacts');
    const { data, updateAccountData } = useAccount();
    const [hoveredContactId, setHoveredContactId] = useState<string | null>(null);
    const [search, setSearch] = useState('');

    const ALL_FILTERS = ['Contacts', 'Favorites', 'Queues', 'Dial plans', 'Shared', 'Parking spots'];
    const [visibleFilters, setVisibleFilters] = useState(ALL_FILTERS);

    const handleToggleFavorite = (contactId: string) => {
        const updatedContacts = data.contacts.map((c: any) =>
            c.id === contactId ? { ...c, favorite: !c.favorite } : c
        );
        updateAccountData({ contacts: updatedContacts });
    };

    const sortedContacts = [...(data.contacts || [])]
        .filter(contact => {
            if (!contact.name.toLowerCase().includes(search.toLowerCase())) return false;
            if (activeFilter === 'Favorites') return contact.favorite;
            if (activeFilter === 'Contacts') return true;
            return false; // Other filters not implemented yet
        })
        .sort((a, b) => a.name.localeCompare(b.name));

    const gridColsClass = width > 840 ? 'grid-cols-4' : width > 630 ? 'grid-cols-3' : width > 420 ? 'grid-cols-2' : 'grid-cols-1';

    return (
        <div
            ref={ref}
            className="p-4 flex flex-col h-full"
        >
            <div className="flex items-center mb-2">
                <h2 className="text-lg font-bold">Directory</h2>
                <div className="flex-1" />
            </div>
            <div className="flex items-center mb-4 flex-wrap pb-2">
                {visibleFilters.map(filter => (
                    <button
                        key={filter}
                        className={`px-3 py-1.5 text-sm rounded-full mr-2 mb-2 font-semibold ${activeFilter === filter ? `bg-[${GOTO_GREEN}] text-white` : 'bg-gray-100 text-gray-800'}`}
                        style={filterButtonBaseStyle}
                        onClick={() => setActiveFilter(filter)}
                    >
                        {filter}
                    </button>
                ))}
                <Popover>
                    <PopoverTrigger asChild>
                        <button className="p-1 hover:bg-gray-100 rounded mb-2"><Pencil className="w-4 h-4" /></button>
                    </PopoverTrigger>
                    <PopoverContent className="w-60 p-2 z-[110]">
                        <div className="font-semibold text-sm mb-2 px-2">Show filters</div>
                        {ALL_FILTERS.map(filter => (
                            <div key={filter} className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded">
                                <Checkbox
                                    id={`filter-${filter}`}
                                    checked={visibleFilters.includes(filter)}
                                    onCheckedChange={(checked) => {
                                        if (checked) {
                                            setVisibleFilters(prev => [...prev, filter]);
                                        } else {
                                            setVisibleFilters(prev => prev.filter(f => f !== filter));
                                        }
                                    }}
                                    className="data-[state=checked]:bg-[#1b8756] data-[state=checked]:border-[#1b8756]"
                                />
                                <Label htmlFor={`filter-${filter}`}>{filter}</Label>
                            </div>
                        ))}
                    </PopoverContent>
                </Popover>
            </div>
            <div className="relative mb-2">
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="text" placeholder="Search contacts" className="w-full pl-8 pr-2 py-1 border rounded-md bg-gray-100" value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <div className={`flex-1 overflow-y-auto grid gap-2 ${gridColsClass}`}>
                {sortedContacts.map(contact => (
                    <div
                        key={contact.id}
                        className="flex items-center justify-between p-2 rounded-lg bg-gray-50 hover:bg-gray-100"
                        onMouseEnter={() => setHoveredContactId(contact.id)}
                        onMouseLeave={() => setHoveredContactId(null)}
                    >
                        <div className="flex items-center min-w-0">
                            <AvatarWithPresence
                                src={contact.avatar}
                                fallback={<div className="bg-gray-300 w-8 h-8 flex items-center justify-center">{getInitials(contact.name)}</div>}
                                presence={contact.presence}
                                className="w-8 h-8 mr-2"
                            />
                            <div>
                                <div className="font-medium truncate text-sm">{contact.name}</div>
                                <div className="text-xs text-gray-500 truncate">{contact.phone || contact.extension}</div>
                            </div>
                        </div>
                        {hoveredContactId === contact.id && <ContactActions contact={contact} onToggleFavorite={handleToggleFavorite} />}
                    </div>
                ))}
            </div>
        </div>
    );
};

const CurrentCallsPanel = () => {
    const [callsTab, setCallsTab] = useState('all');
    const { parkedCall, callState, contact, timer } = useCall();
    const activeCall = callState === 'active' || callState === 'connecting' ? { contact, timer } : null;

    return (
        <div className="flex-1 p-4">
            <h2 className="text-lg font-bold mb-2">Current Calls</h2>
            <div className="flex items-center mb-4 flex-wrap">
                <button className={`px-3 py-1.5 text-sm rounded-full mr-2 mb-2 ${callsTab === 'all' ? `bg-[${GOTO_GREEN}] text-white font-semibold` : 'bg-gray-100 text-gray-800'}`} onClick={() => setCallsTab('all')} style={filterButtonBaseStyle}>All ({(parkedCall ? 1 : 0) + (activeCall ? 1 : 0)})</button>
                <button className={`px-3 py-1.5 text-sm rounded-full mr-2 mb-2 ${callsTab === 'parked' ? `bg-[${GOTO_GREEN}] text-white font-semibold` : 'bg-gray-100 text-gray-800'}`} onClick={() => setCallsTab('parked')} style={filterButtonBaseStyle}>Parked ({parkedCall ? 1 : 0})</button>
                <button className={`px-3 py-1.5 text-sm rounded-full mr-2 mb-2 ${callsTab === 'ringing' ? `bg-[${GOTO_GREEN}] text-white font-semibold` : 'bg-gray-100 text-gray-800'}`} onClick={() => setCallsTab('ringing')} style={filterButtonBaseStyle}>Ringing (0)</button>
                <button className={`px-3 py-1.5 text-sm rounded-full mb-2 ${callsTab === 'onhold' ? `bg-[${GOTO_GREEN}] text-white font-semibold` : 'bg-gray-100 text-gray-800'}`} onClick={() => setCallsTab('onhold')} style={filterButtonBaseStyle}>On hold (0)</button>
            </div>
            <div className="relative mb-2">
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="text" placeholder="Search phone numbers, contacts, queues, and more" className="w-full pl-8 pr-2 py-1 border rounded-md bg-gray-100" />
            </div>
            <div className="text-sm font-medium text-gray-500 p-2">My calls ({activeCall ? 1 : 0})</div>
            {activeCall && (
                <div className="flex items-center justify-between p-2 rounded-lg bg-gray-100">
                    <div className="flex items-center">
                        <Avatar className="w-8 h-8 mr-2"><AvatarFallback className="bg-gray-300">{getInitials(activeCall.contact?.name || '')}</AvatarFallback></Avatar>
                        <div>
                            <div className="font-medium">{activeCall.contact?.name}</div>
                            <div className="text-xs text-gray-500">{activeCall.contact?.number}</div>
                        </div>
                    </div>
                    <div className="text-sm font-medium text-green-700">Active</div>
                    <div className="text-sm font-mono">{formatTime(activeCall.timer)}</div>
                    <button><MoreVertical className="w-4 h-4" /></button>
                </div>
            )}
            {!activeCall && <div className="text-center text-gray-400 py-8">You have no ongoing calls</div>}
            <div className="text-sm font-medium text-gray-500 p-2">Other calls ({parkedCall ? 1 : 0})</div>
            {parkedCall && (
                <div className="flex items-center justify-between p-2 rounded-lg bg-gray-100">
                    <div className="flex items-center">
                        <Avatar className="w-8 h-8 mr-2"><AvatarFallback className="bg-gray-300">{getInitials(parkedCall.contact.name)}</AvatarFallback></Avatar>
                        <div>
                            <div className="font-medium">{parkedCall.contact.name}</div>
                            <div className="text-xs text-gray-500">Parked by {parkedCall.parkedBy}</div>
                        </div>
                    </div>
                    <div className="text-sm font-medium">Parked</div>
                    <div className="text-sm font-mono">{parkedCall.duration}</div>
                    <button><MoreVertical className="w-4 h-4" /></button>
                </div>
            )}
            {!parkedCall && (
                <div className="text-center text-gray-400 py-8">Active and parked calls will appear here</div>
            )}
        </div>
    );
};

const AttendantConsoleHeader = () => {
    const { currentUser } = useUser();
    const user = currentUser || { name: 'User', avatar: '', extension: '0000' };

    return (
        <div className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center">
                <Avatar className="w-8 h-8 mr-3">
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback className="bg-gray-300">{getInitials(user.name)}</AvatarFallback>
                </Avatar>
                <div>
                    <div className="font-semibold">{user.name}</div>
                    <div className="text-sm text-gray-500 flex items-center">
                        (385) 273-1098 ext. {user.extension}
                        <ChevronDown className="w-4 h-4 ml-1" />
                    </div>
                </div>
            </div>
            <Button className="bg-black text-white">
                <GridIcon className="w-4 h-4 mr-2" />
                Dial
            </Button>
        </div>
    );
};

export function AttendantConsole() {
    return (
        <div className="flex flex-col h-full bg-white" style={{ maxHeight: 'calc(740px - 32px)' }}>
            <AttendantConsoleHeader />
            <ResizablePanelGroup direction="horizontal" className="flex-1">
                <ResizablePanel defaultSize={35} minSize={25}>
                    <DirectoryPanel />
                </ResizablePanel>
                <ResizableHandle withHandle />
                <ResizablePanel defaultSize={65} minSize={30}>
                    <CurrentCallsPanel />
                </ResizablePanel>
            </ResizablePanelGroup>
        </div>
    );
}