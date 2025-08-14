import React, { useRef, useEffect } from "react";
import { User, ChevronDown, Download, Tag, UserCheck, X, Check, Paperclip, Smile, Image as ImageIcon, Send } from "lucide-react";

// Helper for initials
function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function ConversationContent({
  name = "test test",
  number = "+1 385-390-1421",
}: {
  name?: string;
  number?: string;
}) {
  // Scroll to bottom on mount (for demo)
  const threadRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (threadRef.current) {
      threadRef.current.scrollTop = threadRef.current.scrollHeight;
    }
  }, []);

  return (
    <div className="flex flex-col h-full w-full bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center px-6 py-4 border-b border-gray-100">
        <span className="flex items-center justify-center rounded-full bg-gray-200 text-gray-700 font-bold mr-4" style={{ width: 44, height: 44, fontSize: 20 }}>
          {getInitials(name)}
        </span>
        <div className="flex flex-col flex-1 min-w-0">
          <div className="font-semibold text-lg text-black leading-tight">{name}</div>
          <div className="text-sm text-gray-500 flex items-center">
            {number}
            <ChevronDown className="w-4 h-4 ml-1 text-gray-400" />
          </div>
        </div>
        <div className="flex items-center gap-2 ml-2">
          <button className="p-1 rounded hover:bg-gray-100" title="Download"><Download className="w-5 h-5 text-gray-500" /></button>
          <button className="p-1 rounded hover:bg-gray-100" title="Tag"><Tag className="w-5 h-5 text-gray-500" /></button>
          <button className="p-1 rounded hover:bg-gray-100" title="Assign"><UserCheck className="w-5 h-5 text-gray-500" /></button>
          <button className="p-1 rounded hover:bg-gray-100" title="Close"><X className="w-5 h-5 text-gray-500" /></button>
          <button className="ml-2 px-3 py-1 rounded border border-green-200 bg-green-50 text-green-700 font-medium text-sm flex items-center gap-1" style={{ fontWeight: 500 }}>
            <Check className="w-4 h-4" />
            Close
          </button>
        </div>
      </div>
      {/* Thread (scrollable) */}
      <div
        ref={threadRef}
        className="flex-1 min-h-0 overflow-y-auto px-0 py-0"
        style={{ background: "#f7f7f7" }}
      >
        <div className="max-w-2xl mx-auto px-8 py-6">
          {/* Title and intro */}
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center rounded-full bg-gray-300 text-gray-700 font-bold" style={{ width: 44, height: 44, fontSize: 22 }}>
              {getInitials(name)}
            </span>
            <div>
              <div className="text-3xl font-bold text-black">{name}</div>
              <div className="text-base text-gray-600 mt-1">
                This is the start of messages between <b>{name}</b> and <b>+14387006367</b> <span role="img" aria-label="wave">👋</span>
              </div>
            </div>
          </div>
          {/* Date divider */}
          <div className="flex items-center my-8">
            <div className="flex-1 border-t border-gray-200" />
            <span className="mx-4 text-gray-500 text-sm font-medium">Aug 1</span>
            <div className="flex-1 border-t border-gray-200" />
          </div>
          {/* Message bubble */}
          <div className="flex items-start gap-3 mb-2">
            <span className="flex items-center justify-center rounded-full bg-gray-200 text-gray-700 font-bold" style={{ width: 36, height: 36, fontSize: 16 }}>
              <User className="w-5 h-5 text-gray-400" />
            </span>
            <div>
              <div className="font-medium text-gray-900 text-sm mb-0.5">{name}</div>
              <div className="bg-white rounded-xl px-4 py-2 text-base text-black shadow border border-gray-100 mb-1" style={{ maxWidth: 340 }}>
                yo!
              </div>
              <div className="text-xs text-gray-500">1:13 PM</div>
            </div>
          </div>
          {/* Date divider */}
          <div className="flex items-center my-8">
            <div className="flex-1 border-t border-gray-200" />
            <span className="mx-4 text-gray-500 text-sm font-medium">Aug 8</span>
            <div className="flex-1 border-t border-gray-200" />
          </div>
          {/* System note */}
          <div className="flex items-center justify-center my-4">
            <span className="text-sm text-gray-500">
              This phone number and conversation were moved here from <span className="text-green-700 font-medium">Campaigns Chat Queue</span>
              <span className="ml-2 text-xs text-gray-400">2:34 PM</span>
              <span className="ml-1 inline-block align-middle">
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><rect width="16" height="16" rx="3" fill="#e5e7eb"/><path d="M8 12h8M12 8v8" stroke="#888" strokeWidth="2" strokeLinecap="round"/></svg>
              </span>
            </span>
          </div>
          {/* Date divider */}
          <div className="flex items-center my-8">
            <div className="flex-1 border-t border-gray-200" />
            <span className="mx-4 text-gray-500 text-sm font-medium">Today</span>
            <div className="flex-1 border-t border-gray-200" />
          </div>
          {/* System note */}
          <div className="flex items-center justify-end my-4">
            <span className="text-sm text-gray-500">
              Conversation assigned to <b>you</b>
              <span className="ml-2 text-xs text-gray-400">9:13 PM</span>
              <span className="ml-1 inline-block align-middle">
                <User className="w-4 h-4 text-gray-400" />
              </span>
            </span>
          </div>
        </div>
      </div>
      {/* Editor */}
      <div className="border-t border-gray-200 bg-white px-8 py-4">
        <div className="mb-2 text-sm text-gray-600 flex items-center gap-2">
          Replying from
          <span className="bg-gray-100 border border-gray-200 rounded px-2 py-0.5 text-gray-900 font-medium text-xs flex items-center gap-1">
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.72 19.72 0 0 1 3.08 4.18 2 2 0 0 1 5 2h3a2 2 0 0 1 2 1.72c.13 1.05.37 2.07.72 3.06a2 2 0 0 1-.45 2.11l-1.27 1.27a16 16 0 0 0 6.29 6.29l1.27-1.27a2 2 0 0 1 2.11-.45c.99.35 2.01.59 3.06.72A2 2 0 0 1 22 16.92z" stroke="#888" strokeWidth="2"/></svg>
            {number}
          </span>
        </div>
        <div className="flex items-end gap-2">
          <div className="flex-1 relative">
            <textarea
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-blue-200 resize-none"
              rows={2}
              placeholder={`Send message to ${name}`}
              style={{ minHeight: 44, maxHeight: 120, fontSize: 16 }}
            />
            <div className="flex items-center gap-2 mt-2">
              <button className="p-1 rounded hover:bg-gray-100" title="Attach image"><ImageIcon className="w-5 h-5 text-green-700" /></button>
              <button className="p-1 rounded hover:bg-gray-100" title="Attach file"><Paperclip className="w-5 h-5 text-green-700" /></button>
              <button className="p-1 rounded hover:bg-gray-100" title="Emoji"><Smile className="w-5 h-5 text-green-700" /></button>
            </div>
          </div>
          <button
            className="ml-2 bg-green-700 hover:bg-green-800 text-white rounded-full p-3 flex items-center justify-center"
            style={{ minWidth: 44, minHeight: 44 }}
            title="Send"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        <div className="text-xs text-gray-400 mt-2 flex items-center justify-between">
          <span>Enter to send. Shift+Enter for a new line.</span>
          <span>297h 10m</span>
        </div>
      </div>
    </div>
  );
}