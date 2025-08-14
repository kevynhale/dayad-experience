import React from "react";
import { User, Paperclip, Image, Smile, CheckCircle2, Tag, Ban, X, Clock, Users, ArrowDown } from "lucide-react";

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function ConversationViewport({
  name = "test test",
  number = "+1 385-390-1421",
}: {
  name?: string;
  number?: string;
}) {
  // Demo data for thread
  const thread = [
    { type: "divider", label: "Aug 1" },
    {
      type: "message",
      author: name,
      avatar: "",
      text: "yo!",
      time: "1:13 PM",
    },
    { type: "divider", label: "Aug 8" },
    {
      type: "system",
      text: (
        <>
          This phone number and conversation were moved here from{" "}
          <span className="text-green-700 font-medium">Campaigns Chat Queue</span>
        </>
      ),
      time: "2:34 PM",
      icon: <Clock className="w-4 h-4 inline ml-1 text-gray-400" />,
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
      icon: <Users className="w-4 h-4 inline ml-1 text-gray-400" />,
      align: "right",
    },
  ];

  return (
    <div className="flex flex-col h-full w-full bg-[#fafbfc] rounded-2xl border border-gray-200 overflow-hidden">
      {/* Top bar */}
      <div className="flex items-center px-6 py-3 border-b border-gray-200 bg-white" style={{ minHeight: 56 }}>
        {/* Avatar */}
        <span
          className="flex items-center justify-center rounded-full font-bold text-white bg-[#bdbdbd] mr-3"
          style={{
            width: 40,
            height: 40,
            fontSize: 18,
            fontFamily: "sans-serif",
            userSelect: "none",
          }}
        >
          {getInitials(name)}
        </span>
        <div className="flex flex-col min-w-0">
          <span className="font-semibold text-base text-black leading-tight">{name}</span>
          <span className="text-sm text-gray-500">{number}</span>
        </div>
        <ArrowDown className="w-4 h-4 text-gray-400 ml-1 mr-4" />
        <div className="flex-1" />
        {/* Action icons */}
        <button className="p-2 rounded hover:bg-gray-100" title="Download"><CheckCircle2 className="w-5 h-5 text-gray-600" /></button>
        <button className="p-2 rounded hover:bg-gray-100" title="Tag"><Tag className="w-5 h-5 text-gray-600" /></button>
        <button className="p-2 rounded hover:bg-gray-100" title="Ban"><Ban className="w-5 h-5 text-gray-600" /></button>
        <button className="p-2 rounded hover:bg-gray-100" title="Close"><X className="w-5 h-5 text-gray-600" /></button>
        <button className="ml-4 px-4 py-1.5 rounded border border-gray-300 bg-[#f6fef7] text-green-700 font-semibold text-base hover:bg-green-50 transition" style={{ minWidth: 80 }}>
          Close
        </button>
      </div>
      {/* Conversation thread (scrollable) */}
      <div className="flex-1 min-h-0 overflow-y-auto px-0 py-0 bg-[#fafbfc]">
        <div className="px-10 py-8">
          {/* Header */}
          <div className="flex items-center mb-6">
            <span
              className="flex items-center justify-center rounded-full font-bold text-white bg-[#bdbdbd] mr-4"
              style={{
                width: 44,
                height: 44,
                fontSize: 22,
                fontFamily: "sans-serif",
                userSelect: "none",
              }}
            >
              {getInitials(name)}
            </span>
            <div>
              <div className="text-3xl font-bold text-black">{name}</div>
            </div>
          </div>
          <div className="mb-8 text-base text-gray-600">
            This is the start of messages between <span className="font-semibold text-black">{name}</span> and <span className="font-semibold text-black">+14387006367</span> <span role="img" aria-label="wave">👋</span>
          </div>
          {/* Thread */}
          <div className="flex flex-col gap-8">
            {thread.map((item, idx) => {
              if (item.type === "divider") {
                return (
                  <div key={idx} className="flex items-center gap-2 my-2">
                    <div className="flex-1 border-t border-gray-200" />
                    <span className="mx-4 text-gray-500 text-sm font-medium">{item.label}</span>
                    <div className="flex-1 border-t border-gray-200" />
                  </div>
                );
              }
              if (item.type === "message") {
                return (
                  <div key={idx} className="flex items-start gap-3">
                    <span
                      className="flex items-center justify-center rounded-full bg-gray-200 text-gray-500 font-bold"
                      style={{
                        width: 32,
                        height: 32,
                        fontSize: 15,
                        fontFamily: "sans-serif",
                        userSelect: "none",
                      }}
                    >
                      <User className="w-5 h-5" />
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-gray-900">{item.author}</div>
                      <div className="inline-block bg-white rounded-xl px-4 py-2 text-base text-black shadow border border-gray-100 mt-1 mb-1">
                        {item.text}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">{item.time}</div>
                    </div>
                  </div>
                );
              }
              if (item.type === "system") {
                return (
                  <div key={idx} className={`flex items-center ${item.align === "right" ? "justify-end" : "justify-start"}`}>
                    <div className="text-sm text-gray-500 flex items-center gap-1">
                      {item.text}
                      {item.time && (
                        <span className="ml-2 text-xs text-gray-400">{item.time}</span>
                      )}
                      {item.icon && <span className="ml-1">{item.icon}</span>}
                    </div>
                  </div>
                );
              }
              return null;
            })}
          </div>
        </div>
      </div>
      {/* Message editor */}
      <div className="border-t border-gray-200 bg-white px-6 py-4" style={{ minHeight: 92 }}>
        <div className="mb-2 text-sm text-gray-600 flex items-center gap-2">
          <span>Replying from</span>
          <span className="bg-gray-100 rounded-full px-3 py-1 text-gray-900 font-medium text-xs flex items-center gap-1">
            <svg width="16" height="16" fill="none" className="inline mr-1" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.72 19.72 0 0 1 3.08 4.18 2 2 0 0 1 5 2h3a2 2 0 0 1 2 1.72c.13 1.05.37 2.07.72 3.06a2 2 0 0 1-.45 2.11l-1.27 1.27a16 16 0 0 0 6.29 6.29l1.27-1.27a2 2 0 0 1 2.11-.45c.99.35 2.01.59 3.06.72A2 2 0 0 1 22 16.92z" stroke="#888" strokeWidth="2" /></svg>
            +14387006367
          </span>
        </div>
        <div className="relative">
          <textarea
            className="w-full border border-gray-300 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-blue-200 resize-none"
            rows={2}
            placeholder={`Send message to ${name}`}
            style={{ minHeight: 48, paddingRight: 44 }}
          />
          {/* Editor icons */}
          <div className="absolute left-3 bottom-2 flex items-center gap-2">
            <button className="p-1 rounded hover:bg-gray-100" title="Attach image"><Image className="w-5 h-5 text-green-700" /></button>
            <button className="p-1 rounded hover:bg-gray-100" title="Attach file"><Paperclip className="w-5 h-5 text-green-700" /></button>
            <button className="p-1 rounded hover:bg-gray-100" title="Emoji"><Smile className="w-5 h-5 text-green-700" /></button>
          </div>
          {/* Send button */}
          <button
            className="absolute right-2 bottom-2 p-1 rounded-full bg-green-700 hover:bg-green-800 transition"
            style={{ width: 32, height: 32 }}
            title="Send"
          >
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-gray-400">297h 10m</span>
          <span className="text-xs text-gray-700 font-medium">
            <span className="font-semibold">Enter</span> to send. <span className="font-semibold">Shift+Enter</span> for a new line.
          </span>
        </div>
      </div>
    </div>
  );
}