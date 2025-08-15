import React, { useState, useMemo, useEffect } from "react";
import { ConversationLayout, ConversationListItem } from "@/components/ConversationLayout";
import { ConversationContent } from "@/components/ConversationContent";
import { User, Mail, MailOpen, Smartphone, Facebook, MessageCircle } from "lucide-react";
import { ConversationFilters } from "@/components/ConversationFilters";
import { useUser } from "@/context/UserContext";
import { useAccount } from "@/context/AccountContext";
import { generateConversations, Message } from "@/data/conversationModel";
import { useInboxFilter } from "@/context/InboxFilterContext";
import { faker } from "@faker-js/faker";

// Use GoTo green for unread indicator
const GOTO_GREEN = "#1b8756";

// Helper to render channel icon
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

// Helper to render assigned user avatar (16x16)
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

// Group conversations by group property
const groupConversations = (list: ConversationListItem[]) => {
  const groupMap: Record<string, ConversationListItem[]> = {};
  list.forEach((item) => {
    const group = item.group || "Other";
    if (!groupMap[group]) groupMap[group] = [];
    groupMap[group].push(item);
  });
  return groupMap;
};

const GROUPS = ["Today", "Yesterday", "This month", "Last month"];

export default function AllInboxes() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showContactPanel, setShowContactPanel] = useState(false);
  const { currentUser } = useUser();
  const { data } = useAccount();
  const { status, setStatus, team, setTeam, inbox, setInbox } = useInboxFilter();
  const [generatorOn, setGeneratorOn] = useState(false); // Control for the generator

  const [conversations, setConversations] = useState<ConversationListItem[]>(() => 
    generateConversations(currentUser, data.inboxes)
  );

  // Inbox Generator Process
  useEffect(() => {
    if (!generatorOn) {
      return; // Do nothing if the generator is off
    }

    const interval = setInterval(() => {
      setConversations(prev => {
        const action = Math.random();
        const userInboxes = data.inboxes.filter((inbox: any) => 
          inbox.team.some((member: any) => member.id === currentUser?.id)
        );

        if (action < 0.5 && prev.length > 0) {
          // Action 1: Add a message to an existing conversation
          const randomConvIndex = Math.floor(Math.random() * prev.length);
          const targetConv = { ...prev[randomConvIndex] };
          const inbox = userInboxes.find(i => i.id === targetConv.inboxId);
          const teamMembers = inbox ? inbox.team : [currentUser];

          const shouldContactReply = Math.random() > 0.5;
          let newMessage: Message;

          if (shouldContactReply) {
            newMessage = {
              id: faker.string.uuid(),
              text: faker.lorem.sentence(),
              timestamp: new Date(),
              sender: 'contact',
              type: 'incoming',
            };
          } else {
            const randomUser = faker.helpers.arrayElement(teamMembers);
            newMessage = {
              id: faker.string.uuid(),
              text: faker.lorem.sentence(),
              timestamp: new Date(),
              sender: 'user',
              userName: randomUser.name,
              userAvatar: randomUser.avatar,
              type: 'outgoing',
            };
          }

          targetConv.messages.push(newMessage);
          targetConv.lastMessage = newMessage.text;
          targetConv.lastTime = newMessage.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          targetConv.unread = true;
          targetConv.group = "Today";
          targetConv.lastMessageFrom = newMessage.sender === 'contact' ? 'contact' : (newMessage.userName === currentUser?.name ? 'user' : 'team');
          targetConv.lastMessageUser = newMessage.sender === 'user' ? (newMessage.userName === currentUser?.name ? 'You' : newMessage.userName) : undefined;


          const restOfConvs = prev.filter(c => c.id !== targetConv.id);
          return [targetConv, ...restOfConvs];

        } else if (userInboxes.length > 0) {
          // Action 2: Create a new conversation
          const randomInbox = faker.helpers.arrayElement(userInboxes);
          const newContactName = faker.person.fullName();
          const now = new Date();
          const initialMessage: Message = {
            id: faker.string.uuid(),
            text: faker.lorem.sentence(),
            timestamp: now,
            sender: 'contact',
            type: 'incoming',
          };

          const newConversation: ConversationListItem = {
            id: faker.string.uuid(),
            name: newContactName,
            number: faker.phone.number(),
            contactName: newContactName,
            lastMessage: initialMessage.text,
            lastTime: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            unread: true,
            group: "Today",
            channel: faker.helpers.arrayElement(["sms", "webchat", "email"]),
            assignedUser: undefined,
            inboxId: randomInbox.id,
            lastMessageFrom: 'contact',
            messages: [initialMessage],
            status: 'open',
          };
          return [newConversation, ...prev];
        }
        return prev; // No change if conditions aren't met
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [generatorOn, data.inboxes, currentUser]);


  // Track hovered conversation id
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const filteredConversations = useMemo(() => {
    return conversations
      .filter(c => c.status === 'open')
      .filter(c => {
        if (status === 'unread' && !c.unread) return false;
        if (team.length > 0 && (!c.assignedUser || !team.includes(c.assignedUser.id.toString()))) return false;
        if (inbox.length > 0 && !inbox.includes(c.inboxId.toString())) return false;
        return true;
      });
  }, [conversations, status, team, inbox]);

  const groupMap = groupConversations(filteredConversations);

  // Use ConversationContent for the selected conversation
  function renderConversation(item?: ConversationListItem) {
    if (!item) return null;
    return <ConversationContent 
      name={item.name} 
      number={item.number} 
      inboxId={item.inboxId}
      assignedUserId={item.assignedUser?.id}
      onBack={() => setSelectedId(null)}
      messages={item.messages}
    />;
  }

  function renderContactPanel() {
    return (
      <div className="flex flex-col items-center justify-center h-full px-6">
        <span className="flex items-center justify-center rounded-full bg-gray-200 w-16 h-16 mb-4">
          <User className="w-8 h-8 text-gray-500" />
        </span>
        <div className="text-lg font-bold text-black mb-1">Contact Panel</div>
        <div className="text-base text-gray-600">Contact details and actions go here.</div>
      </div>
    );
  }

  // Toggle unread state for a conversation
  function handleToggleUnread(id: string) {
    setConversations(prev =>
      prev.map(conv =>
        conv.id === id ? { ...conv, unread: !conv.unread } : conv
      )
    );
  }

  // Custom list item renderer to add hover state, action icon, etc.
  function renderListItem(item: ConversationListItem, isSelected: boolean, onClick: () => void) {
    const isHovered = hoveredId === item.id;
    const bgColor = isHovered
      ? "#e9ecef"
      : isSelected
      ? "#eaf4ef"
      : "#fff";

    return (
      <li
        key={item.id}
        className={`relative flex items-stretch gap-2 cursor-pointer transition rounded-md`}
        style={{
          background: bgColor,
          borderLeft: "none",
          boxShadow: isSelected
            ? "none"
            : "0 2px 8px 0 rgba(60,60,60,0.06)",
          minHeight: 76,
          marginBottom: 0,
          padding: "0.7rem 1rem 0.7rem 0.7rem",
          alignItems: "flex-start",
          borderRadius: 8,
        }}
        tabIndex={0}
        onClick={onClick}
        onMouseEnter={() => setHoveredId(item.id)}
        onMouseLeave={() => setHoveredId(null)}
      >
        {/* Green line for unread, inset so border radius is visible */}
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
        <span className="flex items-center justify-center rounded-full bg-gray-200 w-8 h-8 text-gray-500 font-bold text-base flex-shrink-0 mt-1">
          <User className="w-5 h-5" />
        </span>
        <div className="flex-1 min-w-0 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-sm text-black truncate">{item.name}</span>
          </div>
          <div
            className="text-sm text-gray-600"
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
            {item.contactName ? (
              <span className="text-gray-900">{item.contactName}: </span>
            ) : null}
            {item.lastMessage}
          </div>
        </div>
        <div className="flex flex-col items-end gap-1 min-w-[60px] pt-0.5">
          <span className="text-xs text-gray-500 flex items-center" style={{ minHeight: 24 }}>
            {/* On hover: hide timestamp, show action icon to the left of channel icon */}
            {isHovered ? (
              <>
                <button
                  type="button"
                  aria-label={item.unread ? "Mark as read" : "Mark as unread"}
                  onClick={e => {
                    e.stopPropagation();
                    handleToggleUnread(item.id);
                  }}
                  className="flex items-center justify-center transition"
                  style={{
                    width: 24,
                    height: 24,
                    minWidth: 16,
                    minHeight: 16,
                    marginRight: 4,
                    background: "#fff",
                    border: "1px solid #e5e7eb",
                    borderRadius: 5,
                    boxShadow: "0 4px 16px 0 rgba(60,60,60,0.13), 0 1.5px 4px 0 rgba(60,60,60,0.10)",
                    padding: 0,
                  }}
                  tabIndex={0}
                >
                  {item.unread ? (
                    <Mail className="w-4 h-4 text-gray-700" />
                  ) : (
                    <MailOpen className="w-4 h-4 text-gray-700" />
                  )}
                </button>
                <span className="flex items-center" style={{ height: 16 }}>
                  <ChannelIcon channel={item.channel} />
                  <AssignedUserAvatar assignedUser={item.assignedUser} />
                </span>
              </>
            ) : (
              <>
                {item.lastTime}
                <span className="ml-2 flex items-center" style={{ height: 16 }}>
                  <ChannelIcon channel={item.channel} />
                  <AssignedUserAvatar assignedUser={item.assignedUser} />
                </span>
              </>
            )}
          </span>
        </div>
      </li>
    );
  }

  const handleSelect = (id: string | null) => {
    if (id) {
      setConversations(prev =>
        prev.map(c => (c.id === id ? { ...c, unread: false } : c))
      );
    }
    setSelectedId(id);
    setShowContactPanel(false);
  };

  return (
    <ConversationLayout
      list={filteredConversations}
      groups={GROUPS}
      groupMap={groupMap}
      selectedId={selectedId}
      onSelect={handleSelect}
      renderConversation={renderConversation}
      showContactPanel={showContactPanel}
      renderContactPanel={renderContactPanel}
      filters={<ConversationFilters status={status} setStatus={setStatus} team={team} setTeam={setTeam} inbox={inbox} setInbox={setInbox} />}
      emptyState={
        <div className="flex flex-col items-center">
          <span className="flex items-center justify-center rounded-full bg-gray-200 w-16 h-16 mb-4">
            <User className="w-8 h-8 text-gray-500" />
          </span>
          <div className="text-base text-gray-500">Select a conversation to read.</div>
        </div>
      }
      showSearch={false}
      renderListItem={renderListItem}
    />
  );
}