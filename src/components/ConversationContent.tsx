import React, { useRef, useEffect, useState, useMemo } from "react";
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
  MessageSquare,
  HelpCircle,
  Link as LinkIcon,
  Code,
  ChevronUp,
  Clock,
  Plus,
  Download,
  X,
  UserPlus,
} from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { useAccount } from "@/context/AccountContext";
import { formatPhoneNumber } from "@/lib/utils";
import { useContainerWidth } from "@/hooks/use-container-width";
import { Message } from "@/data/conversationModel";
import { useUser } from "@/context/UserContext";
import { UserType } from "@/data/initialModel";
import { ConversationListItem } from "./ConversationLayout";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { CloseConversationModal } from "./CloseConversationModal";
import { faker } from "@faker-js/faker";
import { useConversations } from "@/context/ConversationContext";
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Contact } from "@/data/contactsModel";

// ... (helper functions remain the same) ...
function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function getDateLabel(date: Date, now: Date) {
  const d = new Date(date);
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);
  const messageDateOnly = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const diff = Math.floor((today.getTime() - messageDateOnly.getTime()) / (1000 * 60 * 60 * 24));
  
  if (diff === 0) return "Today";
  if (diff === 1) return "Yesterday";
  if (today.getFullYear() === d.getFullYear()) {
    return d.toLocaleDateString(undefined, { month: "long", day: "numeric" });
  }
  return d.toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" });
}

function ImageModal({ src, fileName, onClose }: { src: string | null; fileName: string | null; onClose: () => void }) {
  if (!src || !fileName) return null;

  return (
    <div className="fixed inset-0 z-[1000] bg-black/70 backdrop-blur-sm flex items-center justify-center" onClick={onClose}>
      <div className="relative" onClick={e => e.stopPropagation()}>
        <img src={src} alt={fileName} className="max-w-[90vw] max-h-[90vh] rounded-lg shadow-2xl" />
        <button onClick={onClose} className="absolute top-2 right-2 p-2 bg-black/50 text-white rounded-full hover:bg-black/70">
          <X className="w-6 h-6" />
        </button>
        <a href={src} download={fileName} className="absolute top-2 right-14 p-2 bg-black/50 text-white rounded-full hover:bg-black/70">
          <Download className="w-6 h-6" />
        </a>
      </div>
    </div>
  );
}

function ImageAttachment({ attachment, onImageClick }: { attachment: Message['attachment'], onImageClick: (url: string, fileName: string) => void }) {
  const [isHovered, setIsHovered] = useState(false);

  if (!attachment || attachment.type !== 'image') return null;

  return (
    <div
      className="relative w-48 h-36 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onImageClick(attachment.url, attachment.fileName)}
    >
      <img src={attachment.url} alt={attachment.fileName} className="w-full h-full object-cover rounded-lg" />
      {isHovered && (
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center rounded-lg">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <a
                  href={attachment.url}
                  download={attachment.fileName}
                  onClick={e => e.stopPropagation()}
                  className="p-2 bg-white/80 rounded-full text-black hover:bg-white"
                >
                  <Download className="w-6 h-6" />
                </a>
              </TooltipTrigger>
              <TooltipContent>
                <p>{attachment.fileName} ({attachment.size} KB)</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      )}
    </div>
  );
}

const ContactMessage = ({ message, contactName, onImageClick }: { message: Message; contactName: string; onImageClick: (url: string, fileName: string) => void }) => (
  <div className="flex items-start gap-3 mb-2">
    <span className="flex items-center justify-center rounded-full bg-gray-200 text-gray-700 font-bold flex-shrink-0" style={{ width: 36, height: 36, fontSize: 16 }}>
      <User className="w-5 h-5 text-gray-400" />
    </span>
    <div>
      <div className="font-medium text-gray-900 text-sm mb-0.5">{contactName}</div>
      <div className="bg-white rounded-xl shadow border border-gray-100 mb-1" style={{ maxWidth: 340, padding: message.attachment ? '0.5rem' : '0.5rem 1rem' }}>
        {message.attachment && <ImageAttachment attachment={message.attachment} onImageClick={onImageClick} />}
        {message.text && <div className="px-2 py-1 text-base text-black">{message.text}</div>}
      </div>
      <div className="text-xs text-gray-500">{message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
    </div>
  </div>
);

const UserMessage = ({ message, currentUser, onImageClick }: { message: Message; currentUser: UserType | null; onImageClick: (url: string, fileName: string) => void }) => {
  const isCurrentUser = currentUser && message.userName === currentUser.name;
  const displayName = isCurrentUser ? "You" : message.userName;

  return (
    <div className="flex items-start gap-3 mb-2 justify-end">
      <div className="flex flex-col items-end">
        <div className="font-medium text-gray-900 text-sm mb-0.5 text-right">{displayName}</div>
        <div className="rounded-xl shadow border border-gray-200 mb-1" style={{ maxWidth: 340, backgroundColor: 'rgb(234, 244, 239)', padding: message.attachment ? '0.5rem' : '0.5rem 1rem' }}>
          {message.attachment && <ImageAttachment attachment={message.attachment} onImageClick={onImageClick} />}
          {message.text && <div className="px-2 py-1 text-base text-black">{message.text}</div>}
        </div>
        <div className="text-xs text-gray-500 text-right">{message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
      </div>
      <span className="flex items-center justify-center rounded-full bg-gray-200 text-gray-700 font-bold flex-shrink-0" style={{ width: 36, height: 36, fontSize: 16 }}>
        {message.userAvatar ? <img src={message.userAvatar} alt={message.userName} className="w-full h-full rounded-full object-cover" /> : getInitials(message.userName || 'U')}
      </span>
    </div>
  );
};

const SystemCloseMessage = ({ message }: { message: Message }) => (
  <div className="flex items-center justify-center gap-2 my-4 text-sm text-gray-500">
    <Check className="w-4 h-4 text-gray-400" />
    <span>
      Conversation closed by <strong>{message.userName}</strong> at {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
    </span>
  </div>
);

function ClosedConversationFooter({ channelNumber, closedAt }: { channelNumber: string, closedAt?: Date }) {
  const timeAgoDisplay = "3m"; // Hardcoded as per screenshot

  return (
    <div className="flex-shrink-0 px-6 py-4 bg-white border-t border-gray-200">
      <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
        <span>Replied from</span>
        <span className="inline-flex items-center gap-1 bg-gray-100 border border-gray-200 rounded-full px-2 py-0.5 font-medium text-gray-900 text-xs">
          <Phone className="w-4 h-4 mr-1 text-gray-500" />
          {formatPhoneNumber(channelNumber)}
        </span>
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4" />
          <span>{timeAgoDisplay}</span>
        </div>
      </div>
      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
        <span className="font-medium">Start a new conversation with this contact</span>
        <Button variant="outline">
          <Plus className="w-4 h-4 mr-2" />
          Create conversation
        </Button>
      </div>
    </div>
  );
}

export function ConversationContent({
  item,
  onBack,
  onOpenContactPanel,
  onOpenCreateContact,
}: {
  item: ConversationListItem;
  onBack?: () => void;
  onOpenContactPanel?: (contact: Contact) => void;
  onOpenCreateContact?: () => void;
}) {
  const isMobile = useIsMobile();
  const { data } = useAccount();
  const { currentUser } = useUser();
  const { ref: headerRef, width: headerWidth } = useContainerWidth<HTMLDivElement>();
  const { setConversations } = useConversations();

  const threadRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (threadRef.current) {
      threadRef.current.scrollTop = threadRef.current.scrollHeight;
    }
  }, [item.messages]);

  const [input, setInput] = useState("");
  const [isCloseModalOpen, setIsCloseModalOpen] = useState(false);
  const [imageInModal, setImageInModal] = useState<{ url: string; fileName: string } | null>(null);

  const inboxes = data.inboxes || [];
  const inbox = inboxes.find((i: any) => i.id === item.inboxId);
  const queueName = inbox ? inbox.name : "Unknown Queue";
  const assignee = item.assignedUser ? data.users.find(u => u.id === item.assignedUser.id) : null;
  const channelNumber = inbox?.channels?.find((c: any) => c.type === 'phone')?.number || "+14387006367";

  const [unread, setUnread] = useState(item.unread);

  const contact = useMemo(() => data.contacts.find(c => c.id === item.contactId), [data.contacts, item.contactId]);

  const formattedNumber = formatPhoneNumber(item.number);

  const showAssigneeName = headerWidth > 860;
  const showInboxName = headerWidth > 860;
  const showFullActions = headerWidth > 630;

  const groupedMessages = useMemo(() => {
    const groups: Record<string, Message[]> = {};
    const now = new Date();
    if (item.messages) {
      for (const message of item.messages) {
        const label = getDateLabel(message.timestamp, now);
        if (!groups[label]) groups[label] = [];
        groups[label].push(message);
      }
    }
    return groups;
  }, [item.messages]);

  const dateLabels = Object.keys(groupedMessages);

  const isClosed = item.status === 'closed';

  const handleSendMessage = () => {
    if (!input.trim() || !currentUser) return;

    const newMessage: Message = {
      id: faker.string.uuid(),
      text: input.trim(),
      timestamp: new Date(),
      sender: 'user',
      userName: currentUser.name,
      userAvatar: currentUser.avatar,
      type: 'outgoing',
    };

    setConversations(prev =>
      prev.map(conv =>
        conv.id === item.id
          ? {
              ...conv,
              messages: [...conv.messages, newMessage],
              lastMessage: newMessage.text,
              lastTime: newMessage.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              lastMessageFrom: 'user',
              lastMessageUser: 'You',
            }
          : conv
      )
    );

    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleCloseConversation = ({ reason, details }: { reason: string; details: string }) => {
    if (!currentUser) return;
  
    const closedAt = new Date();
    const closeMessage: Message = {
      id: faker.string.uuid(),
      text: `Conversation closed by ${currentUser.name}`,
      timestamp: closedAt,
      sender: 'system',
      userName: currentUser.name,
      userAvatar: currentUser.avatar,
      type: 'system_close',
    };
  
    setConversations(prev =>
      prev.map(conv =>
        conv.id === item.id
          ? {
              ...conv,
              status: 'closed',
              closedBy: currentUser.name,
              closedByUser: { name: currentUser.name, avatar: currentUser.avatar },
              closedAt,
              closeReason: reason,
              closeSummary: details,
              messages: [...conv.messages, closeMessage],
              unread: false,
            }
          : conv
      )
    );

    if (onBack) {
      onBack();
    }
  };

  return (
    <div className="flex flex-col h-full w-full bg-white rounded-t-2xl border border-gray-200 shadow-sm overflow-hidden">
      <ImageModal src={imageInModal?.url || null} fileName={imageInModal?.fileName || null} onClose={() => setImageInModal(null)} />
      <CloseConversationModal
        open={isCloseModalOpen}
        onOpenChange={setIsCloseModalOpen}
        onConfirm={handleCloseConversation}
      />
      {/* Header */}
      <div ref={headerRef} className="flex-shrink-0 flex items-center px-4 md:px-6 py-3 bg-white rounded-t-2xl" style={{ borderBottom: "1px solid #ececec" }}>
        {isMobile && (
          <button onClick={onBack} className="mr-2 p-1">
            <ArrowLeft className="w-5 h-5" />
          </button>
        )}
        <Popover>
          <PopoverTrigger asChild>
            <button className="flex items-center gap-2 p-1 rounded-md hover:bg-gray-100">
              <Avatar className="w-10 h-10">
                <AvatarImage src={contact?.avatar} />
                <AvatarFallback>{getInitials(item.name)}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col items-start min-w-0 mr-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-base text-black truncate max-w-[120px] sm:max-w-[200px]">{item.name}</span>
                  {!isClosed && <UserIcon className="w-4 h-4 text-black opacity-80" />}
                </div>
                <span className="text-sm text-gray-500 truncate">{formattedNumber}</span>
              </div>
              <ChevronDown className="w-4 h-4 text-black opacity-80" />
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-64 p-1">
            {contact ? (
              <Button variant="ghost" className="w-full justify-start" onClick={() => onOpenContactPanel && onOpenContactPanel(contact)}>Contact information</Button>
            ) : (
              <>
                <div className="px-3 py-2 text-sm text-gray-500">0 contact match found</div>
                <Button variant="ghost" className="w-full justify-start" disabled>Search for a contact</Button>
                <Button variant="ghost" className="w-full justify-start" onClick={() => onOpenCreateContact && onOpenCreateContact()}>
                  <UserPlus className="w-4 h-4 mr-2" />
                  Create new contact
                </Button>
              </>
            )}
          </PopoverContent>
        </Popover>
        <div className="flex-1" />
        {isClosed ? (
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Avatar className="w-6 h-6">
              <AvatarImage src={item.closedByUser?.avatar} />
              <AvatarFallback>{getInitials(item.closedBy || '?')}</AvatarFallback>
            </Avatar>
            <span>Closed by <strong>{item.closedBy}</strong></span>
            <div className="flex-1" />
            <div className="flex items-center gap-1">
              <Tag className="w-4 h-4" />
              <span>0</span>
            </div>
          </div>
        ) : (
          <>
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
                onClick={() => setIsCloseModalOpen(true)}
              >
                <Check className="w-4 h-4 text-green-700" />
                <span className="hidden xl:inline">Close</span>
              </button>
            </div>
            <div className="sm:hidden ml-2">
              <MoreVertical className="w-5 h-5" />
            </div>
          </>
        )}
      </div>
      {/* Thread */}
      <div
        ref={threadRef}
        className="flex-1 min-h-0 overflow-y-auto px-0 py-0 bg-white"
      >
        <div className="max-w-2xl mx-auto px-4 md:px-8 py-6">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center rounded-full bg-gray-300 text-gray-700 font-bold" style={{ width: 44, height: 44, fontSize: 22 }}>
              {getInitials(item.name)}
            </span>
            <div>
              <div className="text-3xl font-bold text-black">{item.name}</div>
              <div className="text-base text-gray-600 mt-1">
                This is the start of messages between <b>{item.name}</b> and <b>{formatPhoneNumber(channelNumber)}</b> <span role="img" aria-label="wave">👋</span>
              </div>
            </div>
          </div>
          {dateLabels.map(label => (
            <React.Fragment key={label}>
              <div className="flex items-center my-8">
                <div className="flex-1 border-t border-gray-200" />
                <span className="mx-4 text-gray-500 text-sm font-medium">{label}</span>
                <div className="flex-1 border-t border-gray-200" />
              </div>
              {groupedMessages[label].map(message => {
                if (message.type === 'system_close') {
                  return <SystemCloseMessage key={message.id} message={message} />;
                }
                if (message.type === 'internal_note') {
                  return null;
                }
                if (message.sender === 'contact') {
                  return <ContactMessage key={message.id} message={message} contactName={item.name} onImageClick={(url, fileName) => setImageInModal({ url, fileName })} />;
                }
                return <UserMessage key={message.id} message={message} currentUser={currentUser} onImageClick={(url, fileName) => setImageInModal({ url, fileName })} />;
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
      {/* Editor or Closed Footer */}
      {isClosed ? (
        <ClosedConversationFooter channelNumber={channelNumber} closedAt={item.closedAt} />
      ) : (
        <div className="flex-shrink-0 px-4 pt-4 pb-4 bg-white">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span>Replying from</span>
              <span className="inline-flex items-center gap-1 bg-gray-100 border border-gray-200 rounded-full px-2 py-0.5 font-medium text-gray-900 text-xs">
                <Phone className="w-4 h-4 mr-1 text-gray-500" />
                {formatPhoneNumber(channelNumber)}
              </span>
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24"><path d="M12 8v4l3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/></svg>
              321h 46m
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
            <textarea
              className="w-full border-0 outline-none resize-none text-base flex-1 p-0"
              rows={2}
              placeholder={`Send message to ${item.name}`}
              style={{
                minHeight: 28,
                fontSize: 16,
                boxShadow: "none",
                background: "transparent",
              }}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <div className="flex items-center justify-between mt-2">
              <div className="flex items-center gap-2 text-gray-500">
                <button className="p-1 rounded hover:bg-gray-100"><MessageSquare className="w-4 h-4 text-green-700" /></button>
                <button className="p-1 rounded hover:bg-gray-100"><HelpCircle className="w-4 h-4 text-green-700" /></button>
                <button className="p-1 rounded hover:bg-gray-100"><Paperclip className="w-4 h-4 text-green-700" /></button>
                <button className="p-1 rounded hover:bg-gray-100"><Smile className="w-5 h-5 text-green-700" /></button>
              </div>
              <button
                className="p-0 bg-transparent border-0 ml-2"
                type="button"
                title="Send"
                onClick={handleSendMessage}
                disabled={!input.trim()}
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
      )}
    </div>
  );
}