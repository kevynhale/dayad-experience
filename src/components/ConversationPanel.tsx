import React, { useRef, useEffect } from "react";
import { X, User, ChevronDown, Paperclip, Smile, Image, Send, CheckCircle2, Tag, UserCheck, Clock } from "lucide-react";

type ConversationPanelProps = {
  name: string;
  number?: string;
  onClose?: () => void;
};

export function ConversationPanel({ name, number, onClose }: ConversationPanelProps) {
  // Mock thread data for demo
  const thread = [
    { type: "divider", label: "Aug 1" },
    {
      type: "message",
      author: name,
      avatar: null,
      text: "yo!",
      time: "1:13 PM",
    },
    { type: "divider", label: "Aug 8" },
    {
      type: "system",
      text: (
        <>
          This phone number and conversation were moved here from <span className="text-green-700 font-medium">Campaigns Chat Queue</span>
        </>
      ),
      time: "2:34 PM",
    },
    { type: "divider", label: "Today" },
    {
      type: "system",
      text: (
        <>
          Conversation assigned <span className="font-medium">to you</span>
        </>
      ),
      time: "9:13 PM",
    },
  ];

  // Scroll to bottom on mount
  const threadRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (threadRef.current) {
      threadRef.current.scrollTop = threadRef.current.scrollHeight;
    }
  }, []);

  return (
    <div className="flex flex-col h-full w-full bg-[#f7f7f7] rounded-2xl border border-gray-200">
      {/* Header */}
      <div className="flex items-center px-6 py-4 border-b border-gray-200">
        <span className="flex items-center justify-center rounded-full font-bold text-white bg-gray-400 mr-4" style={{ width: 44, height: 44, fontSize: 20 }}>
          {name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .slice(0, 2)
            .toUpperCase()}
        </span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg text-black truncate">{name}</span>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </div>
          <div className="text-sm text-gray-500 truncate">{number || "+1 385-390-1421"}</div>
        </div>
        <div className="flex items-center gap-2 ml-4">
          <button className="p-1 rounded hover:bg-gray-100" title="Snooze"><Clock className="w-5 h-5 text-gray-500" /></button>
          <button className="p-1 rounded hover:bg-gray-100" title="Tag"><Tag className="w-5 h-5 text-gray-500" /></button>
          <button className="p-1 rounded hover:bg-gray-100" title="Assign"><UserCheck className="w-5 h-5 text-gray-500" /></button>
          <button className="p-1 rounded hover:bg-gray-100" title="Close" onClick={onClose}><X className="w-5 h-5 text-gray-500" /></button>
        </div>
      </div>
      {/* Conversation thread */}
      <div ref={threadRef} className="flex-1 overflow-y-auto px-0 py-0 bg-[#f7f7f7]">
        <div className="max-w-2xl mx-auto pt-8 pb-4 px-6">
          {/* Title and intro */}
          <div className="flex items-center gap-3 mb-2">
            <span className="flex items-center justify-center rounded-full font-bold text-white bg-gray-400" style={{ width: 44, height: 44, fontSize: 20 }}>
              {name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2)
                .toUpperCase()}
            </span>
            <div>
              <div className="text-2xl font-bold text-black">{name}</div>
            </div>
          </div>
          <div className="text-base text-gray-600 mb-8">
            This is the start of messages between <span className="font-bold">{name}</span> and <span className="font-bold">+14387006367</span> <span role="img" aria-label="wave">👋</span>
          </div>
          {/* Thread */}
          {thread.map((item, idx) => {
            if (item.type === "divider") {
              return (
                <div key={idx} className="flex items-center my-8">
                  <div className="flex-1 border-t border-gray-200" />
                  <span className="mx-4 text-sm text-gray-500 font-medium">{item.label}</span>
                  <div className="flex-1 border-t border-gray-200" />
                </div>
              );
            }
            if (item.type === "message") {
              return (
                <div key={idx} className="flex items-start gap-3 mb-6">
                  <span className="flex items-center justify-center rounded-full bg-gray-200 text-gray-500 font-bold" style={{ width: 36, height: 36 }}>
                    <User className="w-6 h-6" />
                  </span>
                  <div>
                    <div className="font-medium text-gray-900 text-sm mb-1">{item.author}</div>
                    <div className="bg-white rounded-lg px-4 py-2 text-base text-black shadow border border-gray-100 mb-1" style={{ display: "inline-block" }}>
                      {item.text}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">{item.time}</div>
                  </div>
                </div>
              );
            }
            if (item.type === "system") {
              return (
                <div key={idx} className="flex items-center my-8">
                  <div className="flex-1 border-t border-gray-200" />
                  <span className="mx-4 text-sm text-gray-500 font-medium flex items-center gap-1">
                    {item.text}
                    {item.time && <span className="ml-2 text-xs text-gray-400">{item.time}</span>}
                  </span>
                  <div className="flex-1 border-t border-gray-200" />
                </div>
              );
            }
            return null;
          })}
        </div>
      </div>
      {/* Editor */}
      <div className="border-t border-gray-200 bg-white px-6 py-4">
        <div className="mb-2 text-sm text-gray-700">
          Replying from <span className="inline-flex items-center bg-gray-100 rounded px-2 py-1 ml-2 font-medium text-gray-900"><User className="w-4 h-4 mr-1" /> +14387006367</span>
        </div>
        <div className="flex items-end gap-2">
          <div className="flex-1 relative">
            <textarea
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-200 resize-none"
              placeholder={`Send message to ${name}`}
              rows={2}
              style={{ minHeight: 44, maxHeight: 120 }}
            />
            <div className="flex items-center gap-2 mt-2">
              <button className="p-1 rounded hover:bg-gray-100" title="Attach image"><Image className="w-5 h-5 text-gray-500" /></button>
              <button className="p-1 rounded hover:bg-gray-100" title="Attach file"><Paperclip className="w-5 h-5 text-gray-500" /></button>
              <button className="p-1 rounded hover:bg-gray-100" title="Emoji"><Smile className="w-5 h-5 text-gray-500" /></button>
            </div>
          </div>
          <button
            className="ml-2 bg-black text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-gray-900"
            title="Send"
            type="button"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        <div className="text-xs text-gray-400 text-right mt-1">
          Enter to send. Shift+Enter for a new line.
        </div>
      </div>
    </div>
  );
}