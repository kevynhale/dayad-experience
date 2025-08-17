import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Search, User, MoreVertical } from 'lucide-react';
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useCall } from '@/hooks/useCall';

function getInitials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
}

const DIRECTORY_CONTACTS = [
    { name: "1&2 Holding", ext: "1013" },
    { name: "20250812_1327 John", ext: "+1514-569-6399" },
    { name: "2ndFloor Security", ext: "1010" },
    { name: "Aaliyah Gislason", ext: "(258) 877-9693" },
    { name: "Aaliyah Halvorson", ext: "(385) 293-4135 x28247" },
];

const PARKING_SPOTS = [
    { name: "Spot 1", number: "(801) 900-4621" },
    { name: "Spot 2", number: "" },
    { name: "Spot 3", number: "" },
    { name: "Spot 4", number: "" },
    { name: "Spot 5", number: "" },
    { name: "Spot 6", number: "" },
];

export function AttendantConsole() {
    const [directoryTab, setDirectoryTab] = useState('contacts');
    const [callsTab, setCallsTab] = useState('all');
    const { parkedCall } = useCall();

    return (
        <div className="flex h-full bg-white">
            {/* Directory Panel */}
            <div className="w-1/3 border-r p-4 flex flex-col">
                <h2 className="text-lg font-bold mb-2">Directory</h2>
                <div className="flex items-center border-b mb-2">
                    <button className={`px-3 py-2 text-sm ${directoryTab === 'contacts' ? 'border-b-2 border-black font-semibold' : 'text-gray-500'}`} onClick={() => setDirectoryTab('contacts')}>Contacts</button>
                    <button className={`px-3 py-2 text-sm ${directoryTab === 'favorites' ? 'border-b-2 border-black font-semibold' : 'text-gray-500'}`} onClick={() => setDirectoryTab('favorites')}>Favorites</button>
                    <button className={`px-3 py-2 text-sm ${directoryTab === 'parking' ? 'border-b-2 border-black font-semibold' : 'text-gray-500'}`} onClick={() => setDirectoryTab('parking')}>Parking spots</button>
                </div>
                <div className="relative mb-2">
                    <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input type="text" placeholder={directoryTab === 'parking' ? "Search parking spots" : "Search contacts"} className="w-full pl-8 pr-2 py-1 border rounded-md" />
                </div>
                <div className="flex-1 overflow-y-auto">
                    {directoryTab === 'contacts' && DIRECTORY_CONTACTS.map(contact => (
                        <div key={contact.name} className="flex items-center p-2 rounded hover:bg-gray-100">
                            <Avatar className="w-8 h-8 mr-2"><AvatarFallback className="bg-gray-300">{getInitials(contact.name)}</AvatarFallback></Avatar>
                            <div>
                                <div className="font-medium">{contact.name}</div>
                                <div className="text-xs text-gray-500">{contact.ext}</div>
                            </div>
                        </div>
                    ))}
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

            {/* Current Calls Panel */}
            <div className="flex-1 p-4">
                <h2 className="text-lg font-bold mb-2">Current Calls</h2>
                <div className="flex items-center border-b mb-2">
                    <button className={`px-3 py-1 text-sm rounded-full mr-2 ${callsTab === 'all' ? 'bg-green-100 text-green-700 font-semibold' : 'text-gray-500'}`} onClick={() => setCallsTab('all')}>All (1)</button>
                    <button className={`px-3 py-1 text-sm rounded-full mr-2 ${callsTab === 'parked' ? 'bg-green-100 text-green-700 font-semibold' : 'text-gray-500'}`} onClick={() => setCallsTab('parked')}>Parked ({parkedCall ? 1 : 0})</button>
                    <button className={`px-3 py-1 text-sm rounded-full mr-2 ${callsTab === 'ringing' ? 'bg-green-100 text-green-700 font-semibold' : 'text-gray-500'}`} onClick={() => setCallsTab('ringing')}>Ringing (0)</button>
                    <button className={`px-3 py-1 text-sm rounded-full ${callsTab === 'onhold' ? 'bg-green-100 text-green-700 font-semibold' : 'text-gray-500'}`} onClick={() => setCallsTab('onhold')}>On hold (0)</button>
                </div>
                <div className="relative mb-2">
                    <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input type="text" placeholder="Search phone numbers, contacts, queues, and more" className="w-full pl-8 pr-2 py-1 border rounded-md" />
                </div>
                <div className="text-sm font-medium text-gray-500 p-2">My calls (0)</div>
                <div className="text-center text-gray-400 py-8">You have no ongoing calls</div>
                <div className="text-sm font-medium text-gray-500 p-2">Other calls (1)</div>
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
            </div>
        </div>
    );
}