import React, { useRef, useEffect } from "react";
import { X, User, Check, Paperclip, Smile, Image as ImageIcon, ChevronDown } from "lucide-react";

// Mock message data for demo
type Message = {
  id: string;
  sender: string;
  senderAvatar?: string;
  text?: string;
  time: string;
  date: string; // e.g. "Aug 1"
  mine?: boolean;
  image?: string;
  system?: boolean;
};

const MOCK_MESSAGES: Message[] = [
  {
    id: "m1",
    sender: "test test",
    text: "yo!",
    time: "1:13 PM",
    date: "Aug 1",
    mine: false,
  },
  {
    id: "m2",
    sender: "System",
    text: "This phone number and conversation were moved here from Campaigns Chat Queue",
    time: "2:34 PM",
    date: "Aug 8",
    system: true,
  },
  {
    id: "m3",
    sender: "Martin Millet",
    text: "t2",
    time: "8:32 AM",
    date: "Jul 29",
    mine: true,
  },
  {
    id: "m4",
    sender: "Martin Millet",
    text: "Hello this is a utility message",
    time: "9:50 AM",
    date: "Jul 29",
    mine: true,
  },
  {
    id: "m5",
    sender: "Martin Millet",
    text: "Hello\nHere's your image of the week",
    time: "12:04 PM",
    date: "Aug 8",
    mine: true,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
  },
];

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

// Date divider component
function DateDivider({ date }: { date: string }) {
  return (
    <div className="flex items-center my-6">
      <div className="flex-1 h-px bg-gray-200" />
      <span className="mx-4 text-gray-500 text-sm font-semibold">{date}</span>
      <div className="flex-1 h-px bg-gray-200" />
    </div>
  );
}

// Message bubble
function MessageBubble({ msg }: { msg: Message }) {
  if (msg.system) {
    return (
      <div className="flex items-center justify-center my-4">
        <span className="text-gray-500 text-sm">
          {msg.text}
          {msg.time && (
            <span className="ml-2 text-xs text-gray-400">{msg.time}</span>
          )}
        </span>
      </div>
    );
  }
  const isMine = !!msg.mine;
  return (
    <div className={`flex ${isMine ? "justify-end" : "justify-start"} mb-6`}>
      {!isMine && (
        <span className="flex-shrink-0 mr-2">
          <span className="flex items-center justify-center rounded-full bg-gray-200 w-8 h-8 text-gray-500 font-bold text-base">
            {msg.senderAvatar ? (
              <img src={msg.senderAvatar} alt={msg.sender} className="w-8 h-8 rounded-full object-cover" />
            ) : (
              <User className="w-5 h-5" />
            )}
          </span>
        </span>
      )}
      <div className={`max-w-[70%] flex flex-col ${isMine ? "items-end" : "items-start"}`}>
        <div className="flex items-center mb-1">
          <span className="text-xs font-semibold text-gray-700">{msg.sender}</span>
        </div>
        <div
          className={`rounded-2xl px-4 py-3 text-base whitespace-pre-line shadow-sm ${
            isMine
              ? "bg-[#eaf7f2] text-black"
              : "bg-white text-black border border-gray-200"
          }`}
          style={{
            ...(msg.image ? { padding: 0, background: "transparent", boxShadow: "none", border: "none" } : {}),
          }}
        >
          {msg.image && (
            <img
              src={msg.image}
              alt="attachment"
              className="rounded-xl mb-2 max-w-xs max-h-60 object-cover"
              style={{ background: "#f3f3f3" }}
            />
          )}
          {msg.text && (
            <span className="block px-4 py-2">{msg.text}</span>
          )}
        </div>
        <div className="flex items-center gap-1 mt-1">
          <span className="text-xs text-gray-400">{msg.time}</span>
          {isMine && (
            <Check className="w-4 h-4 text-gray-400 ml-1" />
          )}
        </div>
      </div>
      {isMine && (
        <span className="flex-shrink-0 ml-2">
          <span className="flex items-center justify-center rounded-full bg-gray-200 w-8 h-8 text-gray-500 font-bold text-base">
            <User className="w-5 h-5" />
          </span>
        </span>
      )}
    </div>
  );
}

export function ConversationPanel({
  name,
  number,
  onClose,
}: {
  name: string;
  number?: string;
  onClose?: () => void;
}) {
  // Group messages by date for dividers
  const messages = MOCK_MESSAGES;
  const grouped: Record<string, Message[]> = {};
  messages.forEach((msg) => {
    if (!grouped[msg.date]) grouped[msg.date] = [];
    grouped[msg.date].push(msg);
  });
  const dates = Object.keys(grouped);

  // Scroll to bottom on mount
  const threadRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (threadRef.current) {
      threadRef.current.scrollTop = threadRef.current.scrollHeight;
    }
  }, []);

  return (
    <div className="flex flex-col h-full w-full bg-white rounded-2xl border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="flex items-center px-6 py-4 border-b border-gray-200">
        <span className="flex items-center justify-center rounded-full bg-gray-200 w-10 h-10 text-gray-700 font-bold text-xl mr-4">
          {getInitials(name)}
        </span>
        <div className="flex flex-col flex-1 min-w-0">
          <span className="font-bold text-lg text-black truncate">{name}</span>
          {number && (
            <span className="text-sm text-gray-500">{number}</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button className="p-1 rounded hover:bg-gray-100" aria-label="Download">
            <ChevronDown className="w-5 h-5 text-gray-500" />
          </button>
          <button className="p-1 rounded hover:bg-gray-100" aria-label="Close" onClick={onClose}>
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
      </div>
      {/* Conversation thread */}
      <div
        ref={threadRef}
        className="flex-1 overflow-y-auto px-8 py-8 bg-white"
        style={{ minHeight: 0 }}
      >
        {/* Conversation intro (optional) */}
        <div className="flex flex-col items-start mb-8">
          <span className="text-2xl font-bold text-black mb-1">{name}</span>
          <span className="text-base text-gray-500">
            This is the start of messages between <b>{name}</b>
            {number && <> and <b>{number}</b></>}
            {" "}👋
          </span>
        </div>
        {/* Messages grouped by date */}
        {dates.map((date, idx) => (
          <React.Fragment key={date}>
            <DateDivider date={date} />
            {grouped[date].map((msg) => (
              <MessageBubble key={msg.id} msg={msg} />
            ))}
          </React.Fragment>
        ))}
      </div>
      {/* Editor */}
      <div className="px-6 py-4 border-t border-gray-200 bg-white">
        <div className="mb-2 text-xs text-gray-500">
          Replying from <span className="font-semibold">📞 {number || "N/A"}</span>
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
              <button className="p-1 rounded hover:bg-gray-100" aria-label="Attach image">
                <ImageIcon className="w-5 h-5 text-gray-500" />
              </button>
              <button className="p-1 rounded hover:bg-gray-100" aria-label="Attach file">
                <Paperclip className="w-5 h-5 text-gray-500" />
              </button>
              <button className="p-1 rounded hover:bg-gray-100" aria-label="Emoji">
                <Smile className="w-5 h-5 text-gray-500" />
              </button>
            </div>
          </div>
          <button
            className="ml-2 px-4 py-2 rounded bg-black text-white font-medium hover:bg-gray-900"
            type="button"
          >
            Send
          </button>
        </div>
        <div className="text-xs text-gray-400 text-right mt-1">
          Enter to send. Shift+Enter for a new line.
        </div>
      </div>
    </div>
  );
}