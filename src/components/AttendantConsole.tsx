import React, { useState } from 'react';
import { Search, Users, MoreVertical, Maximize, Pencil, ChevronDown, Phone, MessageSquare, User as UserIcon, Star } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useCall } from '@/hooks/useCall';
import { useAccount } from '@/context/AccountContext';
import { useUser } from '@/context/UserContext';
import { Button } from '@/components/ui/button';
import { GridIcon } from './icons/GridIcon';
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { formatTime } from '@/lib/utils';

function getInitials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
}

const PARKING_SPOTS = [
    { name: "Spot 1", number: "(801) 900-4621" },
    { name: "Spot 2", number: "" },
    { name: "Spot 3", number: "" },
    { name: "Spot 4", number: "" },
    { name: "Spot 5", number: "" },
    { name: "Spot 6", number: "" },
];

const GOTO_GREEN = "#1b8756";

const filterButtonBaseStyle: React.CSSProperties = {
    fontFamily: 'Arial, sans-serif',
    fontSize: '13.3333px',
    fontWeight: 400,
};

const ContactActions = ({ contact }: { contact: any }) => {
    const { startCall } = useCall();

    return (
        <div className="flex items-center gap-2">
            <Button size="icon" className="w-8 h-8 rounded-full" style={{ backgroundColor: GOTO_GREEN }} onClick={() => startCall({ name: contact.name, number: contact.phone, avatar: contact.avatar })}>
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
                    <button className="w-full text-left flex items-center gap-2 p-2 rounded hover:bg-gray-100 text-sm">
                        <Star className="w-4 h-4" /> Add to favorites
                    </button>
                </PopoverContent>
            </Popover>
        </div>
    );
};

const DirectoryPanel = () => {
    const [activeFilters, setActiveFilters] = useState<string[]>(['Contacts', 'Parking spots', 'Favorites']);
    const { data } = useAccount();
    const [hoveredContactId, setHoveredContactId] = useState<string | null>(null);
    const [tempFilters, setTempFilters] = useState({
        contactType: ['Shared'],
        groups: ['Dial plans', 'Favorites']
    });

    const handleApplyFilters = (newFilters: { contactType: string[], groups: string[] }) => {
        const newActiveFilters = ['Contacts', 'Parking spots']; // Base filters
        if (newFilters.contactType.includes('Company')) newActiveFilters.push('Company');
        if (newFilters.contactType.includes('Shared')) newActiveFilters.push('Shared');
        if (newFilters.contactType.includes('Private')) newActiveFilters.push('Private');
        if (newFilters.groups.includes('Favorites')) newActiveFilters.push('Favorites');
        if (newFilters.groups.includes('Queues')) newActiveFilters.push('Queues');
        if (newFilters.groups.includes('Ring groups')) newActiveFilters.push('Ring groups');
        if (newFilters.groups.includes('Dial plans')) newActiveFilters.push('Dial plans');
        setActiveFilters(newActiveFilters);
    };

    const sortedContacts = [...(data.contacts || [])].sort((a, b) => a.name.localeCompare(b.name));

    return (
        <div className="border-r p-4 flex flex-col h-full" style={{ width: '420px', flexShrink: 0 }}>
            <div className="flex items-center mb-2">
                <h2 className="text-lg font-bold">Directory</h2>
                <button className="p-1 hover:bg-gray-100 rounded ml-2"><Maximize className="w-4 h-4" /></button>
            </div>
            <div className="flex items-center mb-4 flex-wrap pb-2">
                {activeFilters.map(filter => (
                    <button key={filter} className={`px-3 py-1.5 text-sm rounded-full mr-2 mb-2 font-semibold bg-[${GOTO_GREEN}] text-white`} style={filterButtonBaseStyle}>{filter}</button>
                ))}
                <Popover>
                    <PopoverTrigger asChild>
                        <button className="p-1 hover:bg-gray-100 rounded ml-auto"><Pencil className="w-4 h-4" /></button>
                    </PopoverTrigger>
                    <PopoverContent className="w-80 p-4 z-[110]">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <h4 className="font-semibold mb-2">Contact type</h4>
                                <div className="space-y-2">
                                    <div className="flex items-center"><Checkbox id="company" checked={tempFilters.contactType.includes('Company')} onCheckedChange={(checked) => setTempFilters(f => ({ ...f, contactType: checked ? [...f.contactType, 'Company'] : f.contactType.filter(t => t !== 'Company') }))} /><Label htmlFor="company" className="ml-2">Company</Label></div>
                                    <div className="flex items-center"><Checkbox id="shared" checked={tempFilters.contactType.includes('Shared')} onCheckedChange={(checked) => setTempFilters(f => ({ ...f, contactType: checked ? [...f.contactType, 'Shared'] : f.contactType.filter(t => t !== 'Shared') }))} /><Label htmlFor="shared" className="ml-2">Shared</Label></div>
                                    <div className="flex items-center"><Checkbox id="private" checked={tempFilters.contactType.includes('Private')} onCheckedChange={(checked) => setTempFilters(f => ({ ...f, contactType: checked ? [...f.contactType, 'Private'] : f.contactType.filter(t => t !== 'Private') }))} /><Label htmlFor="private" className="ml-2">Private</Label></div>
                                </div>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-2">Groups</h4>
                                <div className="space-y-2">
                                    <div className="flex items-center"><Checkbox id="favorites" checked={tempFilters.groups.includes('Favorites')} onCheckedChange={(checked) => setTempFilters(f => ({ ...f, groups: checked ? [...f.groups, 'Favorites'] : f.groups.filter(t => t !== 'Favorites') }))} /><Label htmlFor="favorites" className="ml-2">Favorites</Label></div>
                                    <div className="flex items-center"><Checkbox id="queues" checked={tempFilters.groups.includes('Queues')} onCheckedChange={(checked) => setTempFilters(f => ({ ...f, groups: checked ? [...f.groups, 'Queues'] : f.groups.filter(t => t !== 'Queues') }))} /><Label htmlFor="queues" className="ml-2">Queues</Label></div>
                                    <div className="flex items-center"><Checkbox id="ring-groups" checked={tempFilters.groups.includes('Ring groups')} onCheckedChange={(checked) => setTempFilters(f => ({ ...f, groups: checked ? [...f.groups, 'Ring groups'] : f.groups.filter(t => t !== 'Ring groups') }))} /><Label htmlFor="ring-groups" className="ml-2">Ring groups</Label></div>
                                    <div className="flex items-center"><Checkbox id="dial-plans" checked={tempFilters.groups.includes('Dial plans')} onCheckedChange={(checked) => setTempFilters(f => ({ ...f, groups: checked ? [...f.groups, 'Dial plans'] : f.groups.filter(t => t !== 'Dial plans') }))} /><Label htmlFor="dial-plans" className="ml-2">Dial plans</Label></div>
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-end gap-2 mt-4">
                            <Button variant="ghost">Cancel</Button>
                            <Button onClick={() => handleApplyFilters(tempFilters)}>Apply</Button>
                        </div>
                    </PopoverContent>
                </Popover>
            </div>
            <div className="relative mb-2">
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="text" placeholder="Search contacts" className="w-full pl-8 pr-2 py-1 border rounded-md bg-gray-100" />
            </div>
            <div className="flex-1 overflow-y-auto">
                {sortedContacts.map(contact => (
                    <div 
                        key={contact.id} 
                        className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-100"
                        onMouseEnter={() => setHoveredContactId(contact.id)}
                        onMouseLeave={() => setHoveredContactId(null)}
                    >
                        <div className="flex items-center">
                            <Avatar className="w-8 h-8 mr-2">
                                <AvatarImage src={contact.avatar} />
                                <AvatarFallback className="bg-gray-300">{getInitials(contact.name)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <div className="font-medium">{contact.name}</div>
                                <div className="text-xs text-gray-500">{contact.phone}</div>
                            </div>
                        </div>
                        {hoveredContactId === contact.id && <ContactActions contact={contact} />}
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
        <div className="flex flex-col h-full bg-white">
            <AttendantConsoleHeader />
            <div className="flex flex-1 overflow-hidden">
                <DirectoryPanel />
                <CurrentCallsPanel />
            </div>
        </div>
    );
}