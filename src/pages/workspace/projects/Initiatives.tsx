import React, { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { List, LayoutDashboard, MessageSquare, Paperclip, Radio } from 'lucide-react';

// --- Provided mock data ---
const MOCK_INITIATIVES = [
  {
    id: 3563834,
    key: "GTC-635",
    summary: "WhatsApp Broadcast Campaigns",
    assigneeName: "Kevyn Hale",
    hasCustomUserAvatar: false,
    autoUserAvatar: { letter: "K", color: "#7bc1a1" },
    extraFields: [
      { id: "fixVersions", label: "Fix Version/s", editable: false, renderer: "text" },
      { id: "customfield_17230", label: "Parent Link", editable: false, renderer: "html", html: '<img class="jpo-parent-field-issue-type-icon" src="/secure/viewavatar?size=xsmall&amp;avatarId=16500&amp;avatarType=issuetype"/><a class="jpo-parent-field-issue-key" href="/browse/GTC-421">GTC-421</a><span>Grow LATAM</span>' },
      { id: "customfield_18032", label: "Target end", editable: false, renderer: "html", html: '<span title="15/Oct/25"><time datetime="2025-10-15">15/Oct/25</time></span>' }
    ]
  },
  {
    id: 3519320,
    key: "GTC-581",
    summary: "[AIR, phase 3] Contacts Capabilities",
    assigneeName: "Guillaume Alarie",
    avatarUrl: "https://jira.ops.expertcity.com/secure/useravatar?ownerId=JIRAUSER63841&avatarId=33605",
    hasCustomUserAvatar: true,
    extraFields: [
      { id: "fixVersions", label: "Fix Version/s", editable: false, renderer: "text", text: "DWF - Phase 3 - AI Agent beta + Digital - Nov 2025" },
      { id: "customfield_17230", label: "Parent Link", editable: false, renderer: "html", html: '<img class="jpo-parent-field-issue-type-icon" src="/secure/viewavatar?size=xsmall&amp;avatarId=16500&amp;avatarType=issuetype"/><a class="jpo-parent-field-issue-key" href="/browse/GTC-332">GTC-332</a><span>AI Employee - AI Receptionist</span>' },
      { id: "customfield_18032", label: "Target end", editable: false, renderer: "html", html: '<span title="31/Dec/25"><time datetime="2025-12-31">31/Dec/25</time></span>' }
    ]
  },
  {
    id: 3408435,
    key: "GTC-587",
    summary: "Chat Assistant: Schedule node",
    assigneeName: "Cloelie Roy",
    hasCustomUserAvatar: false,
    autoUserAvatar: { letter: "C", color: "#4a6785" },
    extraFields: [
      { id: "fixVersions", label: "Fix Version/s", editable: false, renderer: "text" },
      { id: "customfield_17230", label: "Parent Link", editable: false, renderer: "html", html: '<img class="jpo-parent-field-issue-type-icon" src="/secure/viewavatar?size=xsmall&amp;avatarId=16500&amp;avatarType=issuetype"/><a class="jpo-parent-field-issue-key" href="/browse/GTC-303">GTC-303</a><span>Drive adoption of Digital capabilities through best in class Omni experience</span>' },
      { id: "customfield_18032", label: "Target end", editable: false, renderer: "html", html: '<span title="28/Oct/25"><time datetime="2025-10-28">28/Oct/25</time></span>' }
    ]
  },
  {
    id: 3593411,
    key: "GTC-689",
    summary: "Custom Roles & permissions for GTC",
    assigneeName: "Cloelie Roy",
    hasCustomUserAvatar: false,
    autoUserAvatar: { letter: "C", color: "#4a6785" },
    extraFields: [
      { id: "fixVersions", label: "Fix Version/s", editable: false, renderer: "text", text: "Platform Permissions" },
      { id: "customfield_17230", label: "Parent Link", editable: false, renderer: "html", html: '<img class="jpo-parent-field-issue-type-icon" src="/secure/viewavatar?size=xsmall&amp;avatarId=16500&amp;avatarType=issuetype"/><a class="jpo-parent-field-issue-key" href="/browse/GTC-303">GTC-303</a><span>Drive adoption of Digital capabilities through best in class Omni experience</span>' },
      { id: "customfield_18032", label: "Target end", editable: false, renderer: "html", html: '<span title="30/Jun/26"><time datetime="2026-06-30">30/Jun/26</time></span>' }
    ]
  }
];

// Helper to parse epic info from html
function parseEpicHtml(html: string) {
  // Extract key and title from the html string
  const keyMatch = html.match(/<a[^>]*>([^<]+)<\/a>/);
  const titleMatch = html.match(/<span>([^<]+)<\/span>/);
  return {
    key: keyMatch ? keyMatch[1] : null,
    title: titleMatch ? titleMatch[1] : null,
  };
}

// Helper to parse target end date from html
function parseTargetEndHtml(html: string) {
  const dateMatch = html.match(/<time[^>]*>([^<]+)<\/time>/);
  return dateMatch ? dateMatch[1] : null;
}

const KanbanCard = ({ item }: { item: typeof MOCK_INITIATIVES[0] }) => {
  // Find epic, fix version, target end
  const epicField = item.extraFields.find(f => f.id === "customfield_17230");
  const fixVersionField = item.extraFields.find(f => f.id === "fixVersions");
  const targetEndField = item.extraFields.find(f => f.id === "customfield_18032");

  const epic = epicField && epicField.html ? parseEpicHtml(epicField.html) : null;
  const fixVersion = fixVersionField && fixVersionField.text ? fixVersionField.text : null;
  const targetEnd = targetEndField && targetEndField.html ? parseTargetEndHtml(targetEndField.html) : null;

  // Dots row (16 dots, active = 3rd for demo)
  const dots = Array.from({ length: 16 });

  return (
    <div
      className="bg-white rounded-lg border shadow-sm mb-2 relative"
      style={{
        borderLeft: '4px solid #2563eb',
        minWidth: 260,
        maxWidth: 320,
        boxShadow: '0 2px 8px 0 rgba(60,60,60,0.10)',
        padding: 0,
      }}
    >
      <div className="p-3 pb-2">
        <div className="font-bold text-[#2c3e60] text-base leading-tight mb-1">{item.key}</div>
        <div className="text-[15px] font-semibold text-[#22304a] mb-2 leading-snug">{item.summary}</div>
        {/* Epic row */}
        {epic && epic.key ? (
          <div className="flex items-center mb-1">
            <Radio className="w-4 h-4 text-gray-400 mr-1" />
            <a
              href={`#`}
              className="text-blue-600 font-medium hover:underline text-[15px] mr-1"
              style={{ lineHeight: 1.1 }}
              tabIndex={0}
            >
              {epic.key}
            </a>
            <span className="text-[15px] text-[#22304a]">{epic.title}</span>
          </div>
        ) : (
          <div className="italic text-gray-400 mb-1">None</div>
        )}
        {/* Fix version row */}
        <div className="italic text-gray-400 mb-1">{fixVersion || "None"}</div>
        {/* Target end row */}
        <div className="italic text-gray-400 mb-1">{targetEnd || "None"}</div>
        {/* Assignee, icons row */}
        <div className="flex items-center gap-2 mt-2 mb-1">
          <Avatar className="w-6 h-6">
            {item.hasCustomUserAvatar && item.avatarUrl ? (
              <AvatarImage src={item.avatarUrl} />
            ) : (
              <AvatarFallback style={{ background: item.autoUserAvatar?.color || "#eee", color: "#fff" }}>
                {item.autoUserAvatar?.letter || (item.assigneeName?.[0] || "?")}
              </AvatarFallback>
            )}
          </Avatar>
          {/* Purple icon */}
          <span className="inline-flex items-center justify-center w-6 h-6 rounded bg-purple-200">
            <MessageSquare className="w-4 h-4 text-purple-700" />
          </span>
          {/* Yellow icon */}
          <span className="inline-flex items-center justify-center w-6 h-6 rounded bg-yellow-200">
            <Paperclip className="w-4 h-4 text-yellow-700" />
          </span>
        </div>
        {/* Dots row */}
        <div className="flex items-center gap-1 mt-2 mb-1">
          {dots.map((_, i) => (
            <span
              key={i}
              className={`inline-block rounded-full`}
              style={{
                width: 7,
                height: 7,
                background: i === 2 ? "#2563eb" : "#d1d5db",
                marginRight: i < dots.length - 1 ? 2 : 0,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const KanbanColumn = ({ status, initiatives }: { status: string, initiatives: typeof MOCK_INITIATIVES }) => {
  return (
    <div className="w-80 flex-shrink-0 bg-gray-100 rounded-lg flex flex-col">
      <h3 className="font-semibold p-3 border-b text-sm text-gray-500">{status} {initiatives.length} OF {initiatives.length}</h3>
      <div className="p-2 space-y-2 overflow-y-auto flex-1">
        {initiatives.map(item => <KanbanCard key={item.id} item={item} />)}
      </div>
    </div>
  );
};

export default function Initiatives() {
  const [view, setView] = useState<'kanban' | 'list'>('kanban');
  // For demo, all initiatives in one column
  const statusOrder = ['In Progress'];
  const groupedByStatus = { 'In Progress': MOCK_INITIATIVES };

  return (
    <div className="p-8 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Initiatives</h1>
        <div>
          <Button variant={view === 'kanban' ? 'secondary' : 'ghost'} onClick={() => setView('kanban')}><LayoutDashboard className="w-4 h-4 mr-2" />Kanban</Button>
          <Button variant={view === 'list' ? 'secondary' : 'ghost'} onClick={() => setView('list')}><List className="w-4 h-4 mr-2" />List</Button>
        </div>
      </div>
      {view === 'kanban' ? (
        <div className="flex gap-4 overflow-x-auto pb-4 flex-1">
          {statusOrder.map(status => (
            <KanbanColumn key={status} status={status} initiatives={groupedByStatus[status]} />
          ))}
        </div>
      ) : (
        <div className="text-gray-500 p-8">List view coming soon.</div>
      )}
    </div>
  );
}