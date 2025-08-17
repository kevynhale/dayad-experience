import React, { useState } from 'react';
import { Search, Users, MoreVertical, Maximize, Pencil, ChevronDown } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useCall } from '@/hooks/useCall';
import { useAccount } from '@/context/AccountContext';
import { useUser } from '@/context/UserContext';
import { Button } from '@/components/ui/button';
import { GridIcon } from './icons/GridIcon';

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

const DirectoryPanel = () => {
    const [directoryTab, setDirectoryTab] = useState('parking');
    const { data } = useAccount();
    const contacts = data.contacts || [];

    return (
        <div className="w-1/3 border-r p-4 flex flex-col">
            <div className="flex items-center justify-between mb-2">
                <h2 className="text-lg font-bold">Directory</h2>
                <div className="flex items-center gap-1">
                    <button className="p-1 hover:bg-gray-100 rounded"><Maximize className="w-4 h-4" /></button>
                    <button className="p-1 hover:bg-gray-100 rounded"><Pencil className="w-4 h-4" /></button>
                </div>
            </div>
            <div className="flex items-center border-b mb-2 flex-wrap">
                <button className={`px-3 py-1.5 text-sm rounded-full mr-2 mb-2 ${directoryTab === 'contacts' ? 'bg-gray-100 font-semibold' : 'text-gray-500'}`} onClick={() => setDirectoryTab('contacts')}>Contacts</button>
                <button className={`px-3 py-1.5 text-sm rounded-full mr-2 mb-2 ${directoryTab === 'favorites' ? 'bg-gray-100 font-semibold' : 'text-gray-500'}`} onClick={() => setDirectoryTab('favorites')}>Favorites</button>
                <button className={`px-3 py-1.5 text-sm rounded-full mr-2 mb-2 ${directoryTab === 'parking' ? `bg-[${GOTO_GREEN}] text-white font-semibold` : 'bg-gray-100 text-gray-800'}`} onClick={() => setDirectoryTab('parking')}>Parking spots</button>
            </div>
            <div className="relative mb-2">
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="text" placeholder={directoryTab === 'parking' ? "Search parking spots" : "Search contacts"} className="w-full pl-8 pr-2 py-1 border rounded-md bg-gray-100" />
            </div>
            <div className="flex-1 overflow-y-auto">
                {directoryTab === 'contacts' && contacts.map(contact => (
                    <div key={contact.id} className="flex items-center p-2 rounded hover:bg-gray-100">
                        <Avatar className="w-8 h-8 mr-2">
                            <AvatarImage src={contact.avatar} />
                            <AvatarFallback className="bg-gray-300">{getInitials(contact.name)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <div className="font-medium">{contact.name}</div>
                            <div className="text-xs text-gray-500">{contact.phone}</div>
                        </div>
                    </div>
                ))}
                {directoryTab === 'favorites' && (
                    <div className="text-center text-gray-400 pt-16">
                        <Users className="w-12 h-12 mx-auto mb-2" />
                        <p>Your favorite contacts will appear here.</p>
                    </div>
                )}
                {directoryTab === 'parking' && PARKING_SPOTS.map(spot => (
                    <div key={spot.name} className="flex items-center justify-between p-2 rounded hover:bg-gray-100">
                        <div className="flex items-center">
                            <div className={`w-2 h-2 rounded-full mr-2 ${spot.number ? 'bg-red-500' : 'bg-green-500'}`}></div>
                            <div>
                                <div className="font-medium">{spot.name}</div>
                                {spot.number && <div className="text-xs text-gray-500">{spot.number}</div>}
                            </div>
                        </div>
                        <button className="text-sm text-blue-600 font-semibold">Pick up</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

const CurrentCallsPanel = () => {
    const [callsTab, setCallsTab] = useState('all');
    const { parkedCall } = useCall();

    return (
        <div className="flex-1 p-4">
            <h2 className="text-lg font-bold mb-2">Current Calls</h2>
            <div className="flex items-center border-b mb-2">
                <button className={`px-3 py-1.5 text-sm rounded-full mr-2 mb-2 ${callsTab === 'all' ? `bg-[${GOTO_GREEN}] text-white font-semibold` : 'bg-gray-100 text-gray-800'}`} onClick={() => setCallsTab('all')}>All ({parkedCall ? 1 : 0})</button>
                <button className={`px-3 py-1.5 text-sm rounded-full mr-2 mb-2 ${callsTab === 'parked' ? 'bg-gray-100 font-semibold' : 'text-gray-500'}`} onClick={() => setCallsTab('parked')}>Parked ({parkedCall ? 1 : 0})</button>
                <button className={`px-3 py-1.5 text-sm rounded-full mr-2 mb-2 ${callsTab === 'ringing' ? 'bg-gray-100 font-semibold' : 'text-gray-500'}`} onClick={() => setCallsTab('ringing')}>Ringing (0)</button>
                <button className={`px-3 py-1.5 text-sm rounded-full ${callsTab === 'onhold' ? 'bg-gray-100 font-semibold' : 'text-gray-500'}`} onClick={() => setCallsTab('onhold')}>On hold (0)</button>
            </div>
            <div className="relative mb-2">
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="text" placeholder="Search phone numbers, contacts, queues, and more" className="w-full pl-8 pr-2 py-1 border rounded-md bg-gray-100" />
            </div>
            <div className="text-sm font-medium text-gray-500 p-2">My calls (0)</div>
            <div className="text-center text-gray-400 py-8">You have no ongoing calls</div>
            <div className="text-sm font-medium text-gray-500 p-2">Other calls ({parkedCall ? 1 : 0})</div>
            {parkedCall && (
                <div className="flex items-center justify-between p-2 rounded bg-gray-50">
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