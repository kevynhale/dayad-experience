import React, { useRef, useEffect, useState } from "react";
import {
  User,
  ChevronDown,
  Tag,
  Ban,
  Check,
  Phone,
  User as UserIcon,
  Inbox,
  Mail,
  MailOpen,
  Smile,
  Paperclip,
  Mic,
  MoreVertical,
  ArrowLeft,
} from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { useAccount } from "@/context/AccountContext";
import { useInboxState } from "@/pages/Inbox";
import { formatPhoneNumber } from "@/lib/utils";
import { useContainerWidth } from "@/hooks/use-container-width";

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
  inboxId,
  assignedUserId,
  onBack,
}: {
  name?: string;
  number?: string;
  inboxId?: number;
  assignedUserId?: number;
  onBack?: () => void;
}) {
  const isMobile = useIsMobile();
  const { data } = useAccount();
  const { inboxes } = useInboxState();
  const { ref: headerRef, width: headerWidth } = useContainerWidth<HTMLDivElement>();

  // Scroll to bottom on mount (for demo)
  const threadRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (threadRef.current) {
      threadRef.current.scrollTop = threadRef.current.scrollHeight;
    }
  }, []);

  // Editor state for demo
  const [input, setInput] = useState("");

  const inbox = inboxes.find(i => i.id === inboxId);
  const queueName = inbox ? inbox.name : "Unknown Queue";
  const assignee = assignedUserId ? data.users.find(u => u.id === assignedUserId) : null;

  // Unread state for the header icon
  const [unread, setUnread] = useState(true);

  const formattedNumber = formatPhoneNumber(number);

  const showAssigneeName = headerWidth > 860;
  const showInboxName = headerWidth > 860;
  const showFullActions = headerWidth > 630;

  return (
    <div className="flex flex-col h-full w-full bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      {/* Cleaned up header */}
      <div ref={headerRef} className="flex items-center px-4 md:px-6 py-3 bg-white" style={{ borderBottom: "1px solid #ececec" }}>
        {isMobile && (
          <button onClick={onBack} className="mr-2 p-1">
            <ArrowLeft className="w-5 h-5" />
          </button>
        )}
        {/* Avatar and name/number */}
        <span
          className="flex items-center justify-center rounded-full font-bold text-white mr-2 md:mr-4 flex-shrink-0"
          style={{
            width: 40,
            height: 40,
            background: "#a05a2c",
            fontSize: 18,
            fontFamily: "sans-serif",
            userSelect: "none",
          }}
        >
          {getInitials(name)}
        </span>
        <div className="flex flex-col min-w-0 mr-4">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-base text-black truncate max-w-[120px] sm:max-w-[200px]">{name}</span>
            <div className="hidden xl:flex items-center gap-2">
              <Phone className="w-4 h-4 text-black opacity-80" />
              <UserIcon className="w-4 h-4 text-black opacity-80" />
              <ChevronDown className="w-4 h-4 text-black opacity-80" />
            </div>
          </div>
          <span className="text-sm text-gray-500 truncate">{formattedNumber}</span>
        </div>
        <div className="flex-1" />
        {/* Queue name and assignee */}
        <div className="hidden lg:flex items-center gap-4">
          <div className="flex items-center gap-1 min-w-0">
            <Inbox className="w-4 h-4 text-black opacity-80 flex-shrink-0" />
            {showInboxName && <span className="font-medium text-sm text-black truncate max-w-[120px]">{queueName}</span>}
            <ChevronDown className="w-4 h-4 text-black opacity-80" />
          </div>
          {assignee && (
            <div className="flex items-center gap-1 min-w-0">
              <span
                className="flex items-center justify-center rounded-full bg-gray-200 flex-shrink-0"
                style={{
                  width: 28,
                  height: 28,
                  overflow: "hidden",
                }}
              >
                <img
                  src={assignee.avatar}
                  alt={assignee.name}
                  className="w-7 h-7 rounded-full object-cover"
                />
              </span>
              {showAssigneeName && <span className="text-black font-medium text-sm truncate max-w-[150px]">Assigned to {assignee.name.split(' ')[0]}</span>}
              <ChevronDown className="w-4 h-4 text-black opacity-80" />
            </div>
          )}
        </div>
        {/* Actions and Close button */}
        <div className="hidden sm:flex items-center gap-0 ml-2 md:ml-4">
          {showFullActions ? (
            <>
              <button
                className="p-0 m-0 bg-transparent border-0 flex items-center justify-center w-7 h-7"
                title={unread ? "Mark as read" : "Mark as unread"}
                aria-label={unread ? "Mark as read" : "Mark as unread"}
                type="button"
                onClick={() => setUnread((v) => !v)}
              >
                {unread ? (
                  <Mail className="w-4 h-4 text-gray-500" />
                ) : (
                  <MailOpen className="w-4 h-4 text-gray-500" />
                )}
              </button>
              <button className="p-0 m-0 bg-transparent border-0 flex items-center justify-center w-7 h-7 mx-1">
                <Tag className="w-4 h-4 text-gray-500" />
              </button>
              <span className="text-gray-500 text-sm mx-1" style={{ minWidth: 16, textAlign: "center" }}>0</span>
              <button className="p-0 m-0 bg-transparent border-0 flex items-center justify-center w-7 h-7 mx-1">
                <Ban className="w-4 h-4 text-gray-500" />
              </button>
              <div className="h-6 w-px bg-gray-200 mx-2 md:mx-3" />
            </>
          ) : (
            <button className="p-1 mr-2">
              <MoreVertical className="w-5 h-5" />
            </button>
          )}
          <button
            className="flex items-center gap-1 px-3 py-1 border border-green-600 text-green-700 font-semibold text-sm rounded bg-white hover:bg-green-50 transition"
            style={{
              fontWeight: 600,
              minHeight: 32,
              minWidth: 0,
              boxShadow: "none",
              lineHeight: 1.1,
            }}
            type="button"
          >
            <Check className="w-4 h-4 text-green-700" />
            <span className="hidden xl:inline">Close</span>
          </button>
        </div>
        <div className="sm:hidden ml-2">
          <MoreVertical className="w-5 h-5" />
        </div>
      </div>
      {/* Thread (scrollable) */}
      <div
        ref={threadRef}
        className="flex-1 min-h-0 overflow-y-auto px-0 py-0 bg-white"
      >
        <div className="max-w-2xl mx-auto px-4 md:px-8 py-6">
          {/* Title and intro */}
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center rounded-full bg-gray-300 text-gray-700 font-bold" style={{ width: 44, height: 44, fontSize: 22 }}>
              {getInitials(name)}
            </span>
            <div>
              <div className="text-3xl font-bold text-black">{name}</div>
              <div className="text-base text-gray-600 mt-1">
                This is the start of messages between <b>{name}</b> and <b>{formatPhoneNumber("+14387006367")}</b> <span role="img" aria-label="wave">👋</span>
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
      {/* Editor area with "Replying from" and timestamp */}
      <div className="px-4 pt-4 pb-4 bg-white">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>Replying from</span>
            <span className="inline-flex items-center gap-1 bg-gray-100 border border-gray-200 rounded-full px-2 py-0.5 font-medium text-gray-900 text-xs">
              <Phone className="w-4 h-4 mr-1 text-gray-500" />
              {formattedNumber}
            </span>
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24"><path d="M12 8v4l3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/></svg>
            297h 10m
          </div>
        </div>
        <div
          className="w-full border border-gray-400 rounded-xl px-4 pt-3 pb-2"
          style={{
            minHeight: 80,
            background: "#fff",
            boxShadow: "none",
            display: "flex",
            flexDirection: "column",
            gap: 0,
          }}
        >
          <div className="flex items-end">
            {/* Editor action icons */}
            <div className="flex items-center gap-2 mr-2">
              <button
                type="button"
                className="p-1 rounded hover:bg-gray-100"
                aria-label="Emoji"
                tabIndex={0}
              >
                <Smile className="w-5 h-5 text-gray-500" />
              </button>
              <button
                type="button"
                className="p-1 rounded hover:bg-gray-100"
                aria-label="Attach file"
                tabIndex={0}
              >
                <Paperclip className="w-5 h-5 text-gray-500" />
              </button>
              <button
                type="button"
                className="p-1 rounded hover:bg-gray-100"
                aria-label="Record audio"
                tabIndex={0}
              >
                <Mic className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            {/* Textarea */}
            <textarea
              className="flex-1 w-full border-0 outline-none resize-none text-base bg-transparent p-0 mb-2"
              rows={2}
              placeholder={`Send message to ${name}`}
              style={{
                minHeight: 28,
                fontSize: 16,
                boxShadow: "none",
                background: "transparent",
                marginBottom: 0,
              }}
              value={input}
              onChange={e => setInput(e.target.value)}
            />
            {/* Send button */}
            <button
              className="p-0 bg-transparent border-0 ml-2"
              type="button"
              title="Send"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24"><path d="M22 2L11 13" stroke="#1b8756" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><polygon points="22 2 15 22 11 13 2 9 22 2" stroke="#1b8756" strokeWidth="2" strokeLinejoin="round"/></svg>
            </button>
          </div>
        </div>
        <div className="text-xs text-gray-400 mt-2 flex items-center justify-end">
          <span>
            <span className="font-semibold text-black">Enter</span> to send. <span className="font-semibold text-black">Shift+Enter</span> for a new line.
          </span>
        </div>
      </div>
    </div>
  );
}