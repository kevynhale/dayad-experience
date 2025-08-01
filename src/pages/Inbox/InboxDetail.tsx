import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Pencil, Plus, Users, Settings as SettingsIcon, MessageCircle } from "lucide-react";
import { INBOXES } from "@/components/InboxTable";

// Helper to get inbox by id
function getInboxById(id: number) {
  return INBOXES.find((i) => i.id === id);
}

function OverlappingTeamAvatars({ team }: { team: any[] }) {
  const maxVisible = 5;
  const visibleMembers = team.slice(0, maxVisible);
  const extraCount = team.length - maxVisible;
  const size = 38;
  const fontSize = 17;
  return (
    <div className="flex items-center" style={{ minWidth: 0 }}>
      <div className="relative flex" style={{ minWidth: 0, height: size }}>
        {visibleMembers.map((member, idx) => (
          <div
            key={idx}
            className="flex items-center justify-center rounded-full border-2 border-white absolute"
            style={{
              left: idx * (size * 0.5),
              width: size,
              height: size,
              background: member.color || "#888",
              zIndex: idx + 1,
              fontWeight: 700,
              fontSize,
              color: "#fff",
              fontFamily: "sans-serif",
              userSelect: "none",
            }}
            title={member.name}
          >
            {member.initials}
          </div>
        ))}
        {extraCount > 0 && (
          <div
            className="flex items-center justify-center rounded-full border-2 border-white absolute"
            style={{
              left: maxVisible * (size * 0.5),
              width: size,
              height: size,
              background: "#000",
              zIndex: 99,
              fontWeight: 700,
              fontSize,
              color: "#fff",
              fontFamily: "sans-serif",
              userSelect: "none",
            }}
            title={`+${extraCount} more`}
          >
            +{extraCount}
          </div>
        )}
        <div style={{ width: (Math.min(team.length, maxVisible) + (extraCount > 0 ? 1 : 0)) * (size * 0.5) + size * 0.5, height: size, pointerEvents: "none" }} />
      </div>
    </div>
  );
}

const CHANNEL_ICONS: Record<string, React.ReactNode> = {
  facebook: (
    <svg width="18" height="18" viewBox="0 0 18 18" className="inline mr-2" fill="none">
      <circle cx="9" cy="9" r="9" fill="#1877F2"/>
      <path d="M12.5 9.75H10.75V15H8.25V9.75H7V7.5H8.25V6.5C8.25 5.25736 9.25736 4.25 10.5 4.25H12.5V6.5H10.75V7.5H12.5V9.75Z" fill="white"/>
    </svg>
  ),
  instagram: (
    <svg width="18" height="18" viewBox="0 0 18 18" className="inline mr-2" fill="none">
      <rect width="18" height="18" rx="4" fill="#E1306C"/>
      <circle cx="9" cy="9" r="3" stroke="white" strokeWidth="1.5"/>
      <circle cx="13" cy="5" r="1" fill="white"/>
    </svg>
  ),
  phone: (
    <svg width="18" height="18" viewBox="0 0 18 18" className="inline mr-2" fill="none">
      <rect width="18" height="18" rx="4" fill="#222"/>
      <path d="M5 6.5C5 10.09 7.91 13 11.5 13H13V11.5C13 11.22 12.78 11 12.5 11H11.5C10.12 11 9 9.88 9 8.5V7.5C9 7.22 8.78 7 8.5 7H7C6.72 7 6.5 6.78 6.5 6.5V5H5V6.5Z" fill="white"/>
    </svg>
  ),
  queue: (
    <svg width="18" height="18" viewBox="0 0 18 18" className="inline mr-2" fill="none">
      <rect width="18" height="18" rx="4" fill="#222"/>
      <path d="M5 7h8v1H5V7zm0 3h8v1H5v-1z" fill="white"/>
    </svg>
  ),
};

export default function InboxDetail() {
  const { id } = useParams<{ id: string }>();
  const inboxId = Number(id);
  const inbox = getInboxById(inboxId);
  const navigate = useNavigate();

  if (!inbox) {
    return (
      <div className="flex flex-col min-h-0 min-w-0 h-full bg-white">
        <div className="flex items-center text-sm text-gray-500 px-8 pt-8 pb-2 gap-2">
          <Link to="/inbox" className="hover:underline text-gray-500">Inbox</Link>
          <span>/</span>
          <span className="text-black">Inbox not found</span>
        </div>
        <div className="flex flex-col items-center justify-center h-full">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Inbox not found</h1>
          <p className="text-gray-500 mb-4">The inbox you are looking for does not exist.</p>
          <Link to="/inbox/inboxes" className="text-blue-600 underline">Back to Inboxes</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-0 min-w-0 h-full bg-white">
      {/* Breadcrumb */}
      <div className="flex items-center text-sm text-gray-500 px-8 pt-8 pb-2 gap-2">
        <Link to="/inbox" className="hover:underline text-gray-500">Inbox</Link>
        <span>/</span>
        <Link to="/inbox/inboxes" className="hover:underline text-blue-600">Inboxes</Link>
        <span>/</span>
        <span className="text-black">{inbox.name}</span>
        <span className="flex items-center gap-1 ml-2">
          <button
            className="p-1 rounded"
            aria-label="Back"
            onClick={() => navigate("/inbox/inboxes")}
            style={{
              color: "#2563eb",
              background: "transparent",
            }}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        </span>
      </div>
      {/* Header */}
      <div className="flex items-center gap-6 px-8 pt-2 pb-4">
        <div>
          <h1 className="text-3xl font-bold text-black flex items-center">
            {inbox.name}
          </h1>
          <div className="text-base text-gray-500 flex items-center mt-1">
            {inbox.channels.length > 0 ? (
              <span className="flex items-center gap-2">
                {inbox.channels.map((ch, idx) => (
                  <span key={idx} className="flex items-center gap-1">
                    {CHANNEL_ICONS[ch.type] || null}
                    <span>{ch.label}</span>
                  </span>
                ))}
              </span>
            ) : (
              <span className="text-gray-400">No channels</span>
            )}
          </div>
        </div>
        <div className="flex-1" />
        <div className="flex items-center gap-4">
          <OverlappingTeamAvatars team={inbox.team} />
          <Button className="bg-black text-white hover:bg-gray-900 rounded px-4 py-2 text-base font-medium flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Add team member
          </Button>
          <Button variant="outline" className="border border-gray-300 text-black font-medium px-4 py-2 text-base rounded flex items-center gap-2">
            <Pencil className="w-4 h-4" />
            Edit inbox
          </Button>
        </div>
      </div>
      {/* Tabs */}
      <div className="px-8">
        <Tabs defaultValue="overview" className="w-full">
          <div className="flex items-end">
            <TabsList
              className="flex items-end bg-transparent px-0 mb-0 border-0 rounded-none"
              style={{
                boxShadow: "none",
                borderRadius: 0,
                paddingLeft: 0,
                justifyContent: "flex-start",
                gap: 0,
                minHeight: 0,
              }}
            >
              <TabsTrigger
                value="overview"
                className="text-base font-medium px-0 py-3 mr-8 border-b-2 data-[state=active]:border-[#316be8] data-[state=active]:text-black data-[state=inactive]:border-transparent data-[state=inactive]:text-gray-500"
                style={{
                  background: "transparent",
                  boxShadow: "none",
                  borderRadius: 0,
                  minWidth: 0,
                  transition: "color 0.15s",
                  zIndex: 10,
                }}
              >
                Overview
              </TabsTrigger>
              <TabsTrigger
                value="team"
                className="text-base font-medium px-0 py-3 mr-8 border-b-2 data-[state=active]:border-[#316be8] data-[state=active]:text-black data-[state=inactive]:border-transparent data-[state=inactive]:text-gray-500"
                style={{
                  background: "transparent",
                  boxShadow: "none",
                  borderRadius: 0,
                  minWidth: 0,
                  transition: "color 0.15s",
                  zIndex: 10,
                }}
              >
                Team
              </TabsTrigger>
              <TabsTrigger
                value="settings"
                className="text-base font-medium px-0 py-3 border-b-2 data-[state=active]:border-[#316be8] data-[state=active]:text-black data-[state=inactive]:border-transparent data-[state=inactive]:text-gray-500"
                style={{
                  background: "transparent",
                  boxShadow: "none",
                  borderRadius: 0,
                  minWidth: 0,
                  transition: "color 0.15s",
                  zIndex: 10,
                }}
              >
                Settings
              </TabsTrigger>
            </TabsList>
          </div>
          {/* Divider line under the tab row */}
          <div
            style={{
              width: "100%",
              height: 1,
              background: "#e5e7eb",
              marginTop: 0,
              marginBottom: 0,
            }}
          />
          <TabsContent value="overview" className="">
            <div className="p-6">
              <div className="text-lg text-gray-700 mb-2">Inbox overview and recent activity will appear here.</div>
              <div className="text-gray-400">You can add more details as needed.</div>
            </div>
          </TabsContent>
          <TabsContent value="team" className="">
            <div className="p-6">
              <div className="text-lg text-gray-700 mb-2">Team members:</div>
              {inbox.team.length === 0 ? (
                <div className="text-gray-400">No team members assigned.</div>
              ) : (
                <ul>
                  {inbox.team.map((member, idx) => (
                    <li key={idx} className="flex items-center gap-3 mb-2">
                      <span
                        className="inline-flex items-center justify-center rounded-full font-bold text-white"
                        style={{
                          width: 32,
                          height: 32,
                          background: member.color,
                          fontSize: 15,
                          fontFamily: "sans-serif",
                          userSelect: "none",
                        }}
                      >
                        {member.initials}
                      </span>
                      <span className="font-medium text-black">{member.name}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </TabsContent>
          <TabsContent value="settings" className="">
            <div className="p-6">
              <div className="text-lg text-gray-700 mb-2 flex items-center gap-2">
                <SettingsIcon className="w-5 h-5" />
                Inbox settings
              </div>
              <div className="text-gray-400">Settings for this inbox will appear here.</div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}