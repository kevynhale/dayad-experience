import React, { useState } from "react";
import {
  X, Star, Phone, User, Globe, Mail, Edit2, ChevronDown, ChevronUp, MessageSquare, MoreHorizontal, MessageCircle, Trash2, Check, Volume2, Rewind, FastForward
} from "lucide-react";

type Voicemail = {
  id: number;
  name: string;
  from: string;
  to: string;
  time: string;
  date: Date;
  duration: string;
  unread: boolean;
};

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function VoicemailDetailsPanel({
  voicemail,
  onClose,
}: {
  voicemail?: Voicemail | null;
  onClose?: () => void;
}) {
  const [infoOpen, setInfoOpen] = useState(true);
  const [voicemailOpen, setVoicemailOpen] = useState(true);
  const [slider, setSlider] = useState(0);

  // Unselected state
  if (!voicemail) {
    return (
      <div className="flex flex-col h-full w-full bg-white overflow-y-auto" style={{ minHeight: 0 }}>
        <div className="flex flex-col items-center justify-center flex-1 px-6 pt-16">
          {/* Voicemail icon */}
          <svg width="56" height="56" fill="none" viewBox="0 0 56 56" className="mb-6">
            <g>
              <rect width="56" height="56" rx="28" fill="#F3F4F6"/>
              <path d="M16 36a8 8 0 1 1 8-8h8a8 8 0 1 1 8 8H16z" stroke="#9CA3AF" strokeWidth="2"/>
            </g>
          </svg>
          <div className="text-lg font-semibold text-gray-900 mb-2">Nothing selected</div>
          <div className="text-base text-gray-500 text-center mb-12">Select a voicemail from the list for more options.</div>
          {/* Voicemail settings card */}
          <div className="w-full flex flex-col items-center mt-8">
            <div className="flex flex-col items-center">
              <svg width="32" height="32" fill="none" viewBox="0 0 24 24" className="mb-2">
                <g>
                  <path d="M6 12a4 4 0 1 1 8 0 4 4 0 1 1-8 0zm8 0a4 4 0 1 1 8 0 4 4 0 1 1-8 0z" fill="#222" fillOpacity="0.08"/>
                  <path d="M6 12a4 4 0 1 1 8 0 4 4 0 1 1-8 0zm8 0a4 4 0 1 1 8 0 4 4 0 1 1-8 0z" stroke="#222" strokeWidth="1.5"/>
                </g>
              </svg>
              <div className="text-base font-semibold text-black mb-1">Voicemail settings</div>
              <div className="text-sm text-gray-500 text-center max-w-xs">
                Record a voicemail greeting and customize your voicemail mailbox settings
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Demo: fake contact info
  const contact = {
    name: voicemail.name,
    title: "Dev",
    company: "GoTo",
    website: "http://goto.com",
    phone: "8019004621",
    email: "kevyn.hale@goto.com",
    notes: "",
    avatar: "",
    shared: true,
    favoriteIceCream: "--",
  };

  // Date/time
  const dateStr = voicemail.date
    ? voicemail.date.toLocaleString(undefined, { month: "long", day: "numeric" })
    : "August 13";
  const timeStr = voicemail.time || "";

  // Duration in seconds for slider (simulate 5s for demo)
  const durationSec = 5;
  const sliderValue = slider;
  const sliderMax = durationSec;

  function formatSec(sec: number) {
    return `00:${sec.toString().padStart(2, "0")}`;
  }

  return (
    <div className="flex flex-col h-full w-full bg-white overflow-y-auto" style={{ minHeight: 0 }}>
      <div className="flex flex-col items-center px-6 pt-6 pb-2 relative">
        {/* Close button */}
        <button
          className="absolute right-2 top-2 p-1 rounded hover:bg-gray-100"
          aria-label="Close"
          onClick={onClose}
        >
          <X className="w-5 h-5 text-gray-700" />
        </button>
        {/* Avatar */}
        <span
          className="flex items-center justify-center rounded-full font-bold text-gray-700 bg-gray-200 mb-2"
          style={{
            width: 64,
            height: 64,
            fontSize: 28,
            fontFamily: "sans-serif",
            userSelect: "none",
          }}
        >
          {getInitials(contact.name)}
        </span>
        {/* Name, title, star */}
        <div className="flex items-center gap-2 mb-0">
          <span className="text-lg font-bold text-black">{contact.name}</span>
          <Star className="w-4 h-4 text-gray-300" />
        </div>
        <div className="text-sm text-gray-500 mb-2">{contact.title}, {contact.company}</div>
        {/* Action buttons */}
        <div className="flex items-center gap-3 mb-2">
          <button className="rounded-full border border-gray-200 w-10 h-10 flex items-center justify-center hover:bg-gray-100" title="Call">
            <Phone className="w-5 h-5 text-gray-700" />
          </button>
          <button className="rounded-full border border-gray-200 w-10 h-10 flex items-center justify-center hover:bg-gray-100" title="Message">
            <MessageCircle className="w-5 h-5 text-gray-700" />
          </button>
          <button className="rounded-full border border-gray-200 w-10 h-10 flex items-center justify-center hover:bg-gray-100" title="More">
            <MoreHorizontal className="w-5 h-5 text-gray-700" />
          </button>
        </div>
        {/* Date/time */}
        <div className="text-xs text-gray-500 mb-2">{dateStr} at {timeStr}</div>
      </div>
      {/* Voicemail card */}
      <div className="px-4 w-full">
        <div className="bg-white rounded-lg border border-gray-200 mb-3">
          <button
            className="flex items-center justify-between w-full px-4 py-3"
            onClick={() => setVoicemailOpen((v) => !v)}
            aria-expanded={voicemailOpen}
            type="button"
          >
            <span className="font-semibold text-base flex items-center gap-2">
              <Phone className="w-5 h-5 text-green-600 mr-1" />
              Voicemail
            </span>
            {voicemailOpen ? (
              <ChevronUp className="w-4 h-4 text-gray-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-gray-400" />
            )}
          </button>
          {voicemailOpen && (
            <div className="px-4 pb-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-semibold bg-gray-100 text-gray-700">
                  <Phone className="w-4 h-4 text-green-600" />
                  {voicemail.duration}
                </span>
              </div>
              {/* Playback controls */}
              <div className="flex items-center gap-3 mb-2">
                <button className="p-1 rounded hover:bg-gray-100" title="Rewind">
                  <Rewind className="w-5 h-5 text-gray-700" />
                </button>
                <button className="p-1 rounded hover:bg-gray-100" title="Play">
                  <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="11" stroke="#222" strokeWidth="1.5" fill="#fff"/>
                    <polygon points="10,8 16,12 10,16" fill="#222"/>
                  </svg>
                </button>
                <button className="p-1 rounded hover:bg-gray-100" title="Fast forward">
                  <FastForward className="w-5 h-5 text-gray-700" />
                </button>
                <button className="p-1 rounded hover:bg-gray-100 ml-2" title="Volume">
                  <Volume2 className="w-5 h-5 text-gray-700" />
                </button>
              </div>
              {/* Slider */}
              <div className="flex items-center gap-2 mb-1">
                <input
                  type="range"
                  min={0}
                  max={sliderMax}
                  value={sliderValue}
                  onChange={e => setSlider(Number(e.target.value))}
                  className="flex-1 accent-blue-600"
                  style={{ width: "100%" }}
                />
              </div>
              <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                <span>{formatSec(sliderValue)}</span>
                <span>{formatSec(sliderMax)}</span>
              </div>
              {/* Actions */}
              <div className="flex items-center gap-3 mt-2">
                <button className="p-1 rounded hover:bg-gray-100" title="Mark as done">
                  <Check className="w-5 h-5 text-gray-700" />
                </button>
                <button className="p-1 rounded hover:bg-gray-100" title="Delete">
                  <Trash2 className="w-5 h-5 text-gray-700" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Contact info card */}
      <div className="px-4 w-full">
        <div className="bg-white rounded-lg border border-gray-200 mb-3">
          <button
            className="flex items-center justify-between w-full px-4 py-3"
            onClick={() => setInfoOpen((v) => !v)}
            aria-expanded={infoOpen}
            type="button"
          >
            <span className="font-semibold text-base">Contact information</span>
            {infoOpen ? (
              <ChevronUp className="w-4 h-4 text-gray-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-gray-400" />
            )}
          </button>
          {infoOpen && (
            <div className="px-4 pb-4">
              <div className="flex items-center gap-2 mb-2">
                <User className="w-4 h-4 text-gray-400" />
                <span className="text-xs bg-gray-100 text-gray-700 rounded px-2 py-0.5">Shared contact</span>
              </div>
              <div className="flex items-center gap-2 mb-1">
                <User className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-900">{contact.name}</span>
              </div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-4 h-4 flex items-center justify-center">
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M12 2l7 7-7 7-7-7 7-7z" stroke="#9ca3af" strokeWidth="2" /></svg>
                </span>
                <span className="text-sm text-gray-900">{contact.title}</span>
              </div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-4 h-4 flex items-center justify-center">
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="#9ca3af" strokeWidth="2" /></svg>
                </span>
                <span className="text-sm text-gray-900">{contact.company}</span>
              </div>
              <div className="flex items-center gap-2 mb-1">
                <Globe className="w-4 h-4 text-gray-400" />
                <a href={contact.website} className="text-sm text-green-700 hover:underline">{contact.website}</a>
              </div>
              <div className="flex items-center gap-2 mb-1">
                <Phone className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-green-700">{contact.phone}</span>
                <span className="ml-2 text-xs bg-gray-100 text-gray-700 rounded px-2 py-0.5">Default</span>
              </div>
              <div className="flex items-center gap-2 mb-1">
                <Mail className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-green-700">{contact.email}</span>
              </div>
              <div className="flex items-center gap-2 mb-1">
                <MessageSquare className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-500">Notes</span>
              </div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-4 h-4 flex items-center justify-center">
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="#9ca3af" strokeWidth="2" /></svg>
                </span>
                <span className="text-sm text-gray-900">Favorite Ice Cream</span>
              </div>
              <div className="text-sm text-gray-500 mb-2 ml-6">{contact.favoriteIceCream}</div>
              <div className="mt-4">
                <button
                  className="w-full flex items-center justify-center gap-2 border border-gray-300 rounded px-4 py-2 text-base font-medium text-gray-900 hover:bg-gray-100"
                  type="button"
                >
                  <Edit2 className="w-5 h-5 mr-1" />
                  Edit contact
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      <div style={{ flex: 1 }} />
    </div>
  );
}