import React, { useState } from 'react';
import { ConversationListItem as ConversationListItemType } from "./ConversationLayout";
import { Mail, MailOpen, Smartphone, Facebook, MessageCircle, ImageIcon, User, Users } from "lucide-react";
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { formatPhoneNumber } from "@/lib/utils";
import { useAccount } from "@/context/AccountContext";
import { useUser } from "@/context/UserContext";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

const GOTO_GREEN = "#1b8756";

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function ChannelIcon({ channel }: { channel?: string }) {
  const iconProps = { className: "w-4 h-4 text-gray-400" };
  switch (channel) {
    case "email":
      return <Mail {...iconProps} />;
    case "sms":
      return <Smartphone {...iconProps} />;
    case "webchat":
      return <MessageCircle {...iconProps} />;
    case "facebook":
      return <Facebook {...iconProps} />;
    case "whatsapp":
      return (
        <span className="inline-block" title="WhatsApp">
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" className="text-gray-400">
            <circle cx="12" cy="12" r="10" stroke="#9ca3af" strokeWidth="2" fill="none"/>
            <path d="M7.5 9.5c.5 2 2.5 4 4.5 4.5" stroke="#9ca3af" strokeWidth="1.5" fill="none"/>
            <circle cx="16" cy="8" r="1" fill="#9ca3af"/>
          </svg>
        </span>
      );
    default:
      return null;
  }
}

function AssignedUserAvatar({ assignedUser }: { assignedUser?: { avatar: string; name: string } }) {
  if (!assignedUser) return null;
  return (
    <span
      className="ml-1 flex items-center"
      title={assignedUser.name}
      style={{
        width: 16,
        height: 16,
        minWidth: 16,
        minHeight: 16,
        borderRadius: "50%",
        overflow: "hidden",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#eee",
      }}
    >
      {assignedUser.avatar ? (
        <img
          src={assignedUser.avatar}
          alt={assignedUser.name}
          style={{
            width: 16,
            height: 16,
            objectFit: "cover",
            borderRadius: "50%",
            display: "block",
          }}
        />
      ) : (
        <User className="w-4 h-4 text-gray-400" />
      )}
    </span>
  );
}

const getDateLabel = (date: Date) => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const messageDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());

    if (messageDate.getTime() === today.getTime()) return "Today";
    return "Older";
};

type ConversationListItemProps = {
  item: ConversationListItemType;
  isSelected: boolean;
  onClick: () => void;
  onToggleUnread: (id: string) => void;
};

export const ConversationListItem = React.memo(({ item, isSelected, onClick, onToggleUnread }: ConversationListItemProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const { data } = useAccount();
  const { currentUser } = useUser();

  const bgColor = isHovered
    ? "#e9ecef"
    : isSelected
    ? "#eaf4ef"
    : "#fff";
  
  const canToggleUnread = !item.assignedUser || item.assignedUser.id === currentUser?.id;

  const isToday = getDateLabel(item.date) === "Today";
  const timeDisplay = isToday ? item.lastTime : item.date.toLocaleDateString([], { month: 'short', day: 'numeric' });
  const inboxName = data.inboxes.find((i: any) => i.id === item.inboxId)?.name || "Unknown Inbox";
  const channelNumber = data.inboxes.find((i: any) => i.id === item.inboxId)?.channels[0]?.number || item.number;
  const contact = data.contacts.find(c => c.id === item.contactId);

  return (
    <li
      className={`relative flex items-stretch gap-2 cursor-pointer transition rounded-md`}
      style={{
        background: bgColor,
        borderLeft: "none",
        boxShadow: isSelected
          ? "none"
          : "0 2px 8px 0 rgba(60,60,60,0.06)",
        minHeight: 76,
        marginBottom: '6px',
        padding: "0.7rem 1rem 0.7rem 0.7rem",
        alignItems: "flex-start",
        borderRadius: 8,
      }}
      tabIndex={0}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {item.unread && (
        <span
          className="absolute"
          style={{
            left: 0,
            top: 0,
            width: 4,
            height: "100%",
            background: GOTO_GREEN,
            borderRadius: "8px 0 0 8px",
            zIndex: 2,
          }}
        />
      )}
      <Avatar className="w-8 h-8 flex-shrink-0 mt-1">
        <AvatarImage src={contact?.avatar} />
        <AvatarFallback className="bg-gray-200 text-gray-500 font-bold text-base">
          {contact ? getInitials(contact.name) : <Users className="w-5 h-5" />}
        </AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0 flex flex-col justify-center">
        <div className="flex items-center gap-2 mb-0.5">
          <span className={`${item.lastMessageFrom === 'contact' ? 'font-bold' : 'font-medium'} text-sm text-black truncate`}>{item.name}</span>
        </div>
        <div
          className="text-xs text-gray-600"
          style={{
            lineHeight: 1.35,
            fontWeight: 400,
            marginBottom: 0,
            marginTop: 0,
            minHeight: 38,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            wordBreak: "break-word",
          }}
        >
          {item.attachment === 'image' ? (
            <span className="flex items-center gap-1"><ImageIcon className="w-4 h-4" /> 1 image</span>
          ) : (
            <>
              {item.lastMessageFrom !== 'contact' ? `${item.lastMessageUser || item.lastMessageFrom}: ` : ''}
              {item.lastMessage}
            </>
          )}
        </div>
      </div>
      <div className="flex flex-col items-end min-w-[60px] pt-0.5">
        <div className="flex items-center" style={{ minHeight: 24 }}>
          {isHovered ? (
            <button
              type="button"
              aria-label={item.unread ? "Mark as read" : "Mark as unread"}
              onClick={e => {
                e.stopPropagation();
                onToggleUnread(item.id);
              }}
              className={`flex items-center justify-center transition ${!canToggleUnread ? 'opacity-50 cursor-not-allowed' : ''}`}
              style={{
                width: 24,
                height: 24,
                minWidth: 16,
                minHeight: 16,
                background: "#fff",
                border: "1px solid #e5e7eb",
                borderRadius: 5,
                boxShadow: "0 4px 16px 0 rgba(60,60,60,0.13), 0 1.5px 4px 0 rgba(60,60,60,0.10)",
                padding: 0,
              }}
              tabIndex={0}
              disabled={!canToggleUnread}
            >
              {item.unread ? (
                <Mail className="w-4 h-4 text-gray-700" />
              ) : (
                <MailOpen className="w-4 h-4 text-gray-700" />
              )}
            </button>
          ) : (
            <span className="text-xs text-gray-500">{timeDisplay}</span>
          )}
        </div>
        <div className="flex items-center gap-1 mt-auto">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <span className="flex items-center" style={{ height: 16 }}>
                  <ChannelIcon channel={item.channel} />
                </span>
              </TooltipTrigger>
              <TooltipContent>
                <div className="text-sm">
                  <p className="font-semibold">{item.channel?.toUpperCase()} ({formatPhoneNumber(channelNumber)})</p>
                  <p>{item.date.toLocaleString()}</p>
                  <p>Inbox: {inboxName}</p>
                </div>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
          <AssignedUserAvatar assignedUser={item.assignedUser} />
        </div>
      </div>
    </li>
  );
});