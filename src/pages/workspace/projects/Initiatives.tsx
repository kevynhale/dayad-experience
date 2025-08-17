import React, { useState, useMemo } from 'react';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { List, LayoutDashboard, MessageSquare, Paperclip, Radio } from 'lucide-react';
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, useSortable, arrayMove, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { SharedTable, ColumnDef } from '@/components/workspace/SharedTable';

// --- Provided mock data ---
const BASE_INITIATIVES = [
  {
    id: "3563834",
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
    id: "3519320",
    key: "GTC-581",
    summary: "[AIR, phase 3] Contacts Capabilities",
    assigneeName: "Guillaume Alarie",
    avatarUrl: "https://jira.ops.expertcity.com/secure/useravatar?ownerId=JIRAUSER63841&avatarId=33605",
    hasCustomUserAvatar: true,
    autoUserAvatar: undefined,
    extraFields: [
      { id: "fixVersions", label: "Fix Version/s", editable: false, renderer: "text", text: "DWF - Phase 3 - AI Agent beta + Digital - Nov 2025" },
      { id: "customfield_17230", label: "Parent Link", editable: false, renderer: "html", html: '<img class="jpo-parent-field-issue-type-icon" src="/secure/viewavatar?size=xsmall&amp;avatarId=16500&amp;avatarType=issuetype"/><a class="jpo-parent-field-issue-key" href="/browse/GTC-332">GTC-332</a><span>AI Employee - AI Receptionist</span>' },
      { id: "customfield_18032", label: "Target end", editable: false, renderer: "html", html: '<span title="31/Dec/25"><time datetime="2025-12-31">31/Dec/25</time></span>' }
    ]
  },
  {
    id: "3408435",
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
    id: "3593411",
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

// All status columns
const STATUS_ORDER = [
  'PROBLEM DISCOVERY',
  'PROBLEM DEFINITION',
  'FOR APPROVAL',
  'SOLUTION DESIGN',
  'BLOCKED',
  'IN PROGRESS',
  'ROLLOUT',
  'DONE'
];

// Helper to parse epic info from html
function parseEpicHtml(html: string) {
  const keyMatch = html.match(/<a[^>]*>([^<]+)<\/a>/);
  const titleMatch = html.match(/<span>([^<]+)<\/span>/);
  return {
    key: keyMatch ? keyMatch[1] : null,
    title: titleMatch ? titleMatch[1] : null,
  };
}
function parseTargetEndHtml(html: string) {
  const dateMatch = html.match(/<time[^>]*>([^<]+)<\/time>/);
  return dateMatch ? dateMatch[1] : null;
}

// --- AI-like generation of 10 more initiatives ---
function randomStatus() {
  return STATUS_ORDER[Math.floor(Math.random() * STATUS_ORDER.length)];
}
function randomId() {
  return Math.floor(Math.random() * 10000000).toString();
}
function randomKey() {
  return `GTC-${Math.floor(500 + Math.random() * 500)}`;
}
function randomAssignee() {
  const assignees = [
    { name: "Kevyn Hale", avatar: null, auto: { letter: "K", color: "#7bc1a1" } },
    { name: "Guillaume Alarie", avatar: "https://jira.ops.expertcity.com/secure/useravatar?ownerId=JIRAUSER63841&avatarId=33605", auto: null },
    { name: "Cloelie Roy", avatar: null, auto: { letter: "C", color: "#4a6785" } },
    { name: "Sandeep Singh", avatar: null, auto: { letter: "S", color: "#e07b3c" } },
    { name: "Ava Smith", avatar: null, auto: { letter: "A", color: "#fbbf24" } },
  ];
  return assignees[Math.floor(Math.random() * assignees.length)];
}
function randomSummary() {
  const samples = [
    "AI-powered Call Routing",
    "SMS Campaign Analytics",
    "User Onboarding Redesign",
    "Integrations Marketplace",
    "Multi-language Support",
    "Advanced Reporting Dashboard",
    "Mobile App Push Notifications",
    "Automated Billing System",
    "Role-based Access Controls",
    "Customer Feedback Widget",
    "Enhanced Security Features",
    "Webchat Widget Improvements",
    "API Rate Limiting",
    "Dark Mode for Admin",
    "Self-service Portal",
    "Automated Testing Suite",
    "Performance Monitoring",
    "Data Export Tool",
    "Single Sign-On Integration",
    "Call Recording Transcription"
  ];
  return samples[Math.floor(Math.random() * samples.length)];
}
function randomExtraFields() {
  // Randomly pick from the base ones, sometimes with text, sometimes not
  const base = [
    { id: "fixVersions", label: "Fix Version/s", editable: false, renderer: "text", text: Math.random() > 0.5 ? "Platform Permissions" : undefined },
    { id: "customfield_17230", label: "Parent Link", editable: false, renderer: "html", html: Math.random() > 0.5
      ? '<img class="jpo-parent-field-issue-type-icon" src="/secure/viewavatar?size=xsmall&amp;avatarId=16500&amp;avatarType=issuetype"/><a class="jpo-parent-field-issue-key" href="/browse/GTC-303">GTC-303</a><span>Drive adoption of Digital capabilities</span>'
      : undefined },
    { id: "customfield_18032", label: "Target end", editable: false, renderer: "html", html: Math.random() > 0.5
      ? `<span title="30/Jun/26"><time datetime="2026-06-30">${Math.random() > 0.5 ? "30/Jun/26" : "15/Oct/25"}</time></span>`
      : undefined },
  ];
  return base;
}
function generateMoreInitiatives(count: number) {
  const arr = [];
  for (let i = 0; i < count; i++) {
    const assignee = randomAssignee();
    arr.push({
      id: randomId(),
      key: randomKey(),
      summary: randomSummary(),
      assigneeName: assignee.name,
      hasCustomUserAvatar: !!assignee.avatar,
      avatarUrl: assignee.avatar || undefined,
      autoUserAvatar: assignee.auto,
      extraFields: randomExtraFields(),
      status: randomStatus(),
    });
  }
  return arr;
}

const initialKanbanData = () => {
  // Assign a status to the base ones for demo
  const baseWithStatus = [
    { ...BASE_INITIATIVES[0], status: 'IN PROGRESS' },
    { ...BASE_INITIATIVES[1], status: 'SOLUTION DESIGN' },
    { ...BASE_INITIATIVES[2], status: 'BLOCKED' },
    { ...BASE_INITIATIVES[3], status: 'ROLLOUT' },
  ];
  const aiGenerated = generateMoreInitiatives(10);
  return [...baseWithStatus, ...aiGenerated];
};

const columns: ColumnDef<any>[] = [
  { accessorKey: 'key', header: 'Key', cell: row => <span className="font-bold">{row.key}</span> },
  { accessorKey: 'summary', header: 'Summary', cell: row => <span>{row.summary}</span> },
  { accessorKey: 'assigneeName', header: 'Assignee', cell: row => (
    <span className="flex items-center gap-2">
      <Avatar className="w-7 h-7">
        {row.hasCustomUserAvatar && row.avatarUrl ? (
          <AvatarImage src={row.avatarUrl} />
        ) : (
          <AvatarFallback style={{ background: row.autoUserAvatar?.color || "#eee", color: "#fff" }}>
            {row.autoUserAvatar?.letter || (row.assigneeName?.[0] || "?")}
          </AvatarFallback>
        )}
      </Avatar>
      {row.assigneeName}
    </span>
  )},
  { accessorKey: 'status', header: 'Status', cell: row => <Badge>{row.status}</Badge> },
];

const KanbanCard = ({ item, listeners, attributes, isDragging }: { item: any, listeners?: any, attributes?: any, isDragging?: boolean }) => {
  const epicField = item.extraFields.find((f: any) => f.id === "customfield_17230");
  const fixVersionField = item.extraFields.find((f: any) => f.id === "fixVersions");
  const targetEndField = item.extraFields.find((f: any) => f.id === "customfield_18032");

  const epic = epicField && epicField.html ? parseEpicHtml(epicField.html) : null;
  const fixVersion = fixVersionField && fixVersionField.text ? fixVersionField.text : null;
  const targetEnd = targetEndField && targetEndField.html ? parseTargetEndHtml(targetEndField.html) : null;

  const dots = Array.from({ length: 16 });

  return (
    <div
      className={`bg-white rounded-lg border shadow-sm mb-2 relative ${isDragging ? "z-20 shadow-2xl" : ""}`}
      style={{
        borderLeft: '4px solid #2563eb',
        minWidth: 260,
        maxWidth: 320,
        boxShadow: isDragging ? '0 8px 32px 0 rgba(60,60,60,0.18)' : '0 2px 8px 0 rgba(60,60,60,0.10)',
        padding: 0,
        opacity: isDragging ? 0.7 : 1,
        cursor: "grab",
      }}
      {...attributes}
      {...listeners}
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

const KanbanColumn = ({ status, items }: { status: string, items: any[] }) => {
  return (
    <div className="w-80 flex-shrink-0 bg-gray-100 rounded-lg flex flex-col min-h-[120px]">
      <h3 className="font-semibold p-3 border-b text-sm text-gray-500">{status} {items.length > 0 ? `${items.length} OF ${items.length}` : ""}</h3>
      <SortableContext items={items.map(i => i.id)} strategy={verticalListSortingStrategy}>
        <div className="p-2 space-y-2 overflow-y-auto flex-1 min-h-[60px]">
          {items.map(item => (
            <SortableKanbanCard key={item.id} item={item} />
          ))}
        </div>
      </SortableContext>
    </div>
  );
};

function SortableKanbanCard({ item }: { item: any }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: item.id,
  });
  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 20 : 1,
  };
  return (
    <div ref={setNodeRef} style={style}>
      <KanbanCard item={item} listeners={listeners} attributes={attributes} isDragging={isDragging} />
    </div>
  );
}

export default function Initiatives() {
  const [view, setView] = useState<'list' | 'kanban'>('list');
  const [cards, setCards] = useState(() => initialKanbanData());

  // Group cards by status
  const grouped: Record<string, any[]> = {};
  STATUS_ORDER.forEach(status => {
    grouped[status] = [];
  });
  for (const card of cards) {
    const status = card.status || 'IN PROGRESS';
    if (!grouped[status]) grouped[status] = [];
    grouped[status].push(card);
  }

  // DnD sensors
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  // Handle drag end
  function handleDragEnd(event: any) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    // Find which column the card was dragged from and to
    let fromStatus = null, toStatus = null;
    for (const status of STATUS_ORDER) {
      if (grouped[status].find(c => c.id === active.id)) fromStatus = status;
      if (grouped[status].find(c => c.id === over.id)) toStatus = status;
    }
    if (!fromStatus || !toStatus) return;

    // If dropped in a new column, update status
    if (fromStatus !== toStatus) {
      setCards(prev =>
        prev.map(c =>
          c.id === active.id ? { ...c, status: toStatus } : c
        )
      );
    } else {
      // Reorder within the same column
      const oldIndex = grouped[fromStatus].findIndex(c => c.id === active.id);
      const newIndex = grouped[toStatus].findIndex(c => c.id === over.id);
      const idsInOrder = arrayMove(grouped[fromStatus].map(c => c.id), oldIndex, newIndex);
      // Flatten all cards, but reorder this column
      setCards(prev => {
        const newCards: any[] = [];
        for (const status of STATUS_ORDER) {
          if (status === fromStatus) {
            const reordered = idsInOrder.map(id => prev.find(c => c.id === id));
            newCards.push(...reordered);
          } else {
            newCards.push(...prev.filter(c => c.status === status));
          }
        }
        return newCards;
      });
    }
  }

  // View toggle icon logic
  const viewIcons = {
    list: <List className="w-5 h-5" />,
    kanban: <LayoutDashboard className="w-5 h-5" />,
  };
  function handleToggleView() {
    setView(v => v === 'list' ? 'kanban' : 'list');
  }

  // Table columns for list view
  const tableColumns = columns;

  // Table data for list view
  const tableData = useMemo(() => cards.map(card => ({
    ...card,
    status: card.status || 'IN PROGRESS',
  })), [cards]);

  // Top bar and filter logic from SharedTable
  // We'll use SharedTable's top bar for both views, but render kanban below for kanban mode
  return (
    <div className="p-8 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Initiatives</h1>
        <Button variant="ghost" onClick={handleToggleView} aria-label="Toggle view">
          {viewIcons[view]}
        </Button>
      </div>
      {view === 'list' ? (
        <SharedTable
          data={tableData}
          columns={tableColumns}
          filterableColumns={[
            { key: "status", label: "Status", type: "enum", options: STATUS_ORDER },
            { key: "assigneeName", label: "Assignee", type: "enum", options: ["Kevyn Hale", "Guillaume Alarie", "Cloelie Roy", "Sandeep Singh", "Ava Smith"] },
          ]}
        />
      ) : (
        <>
          {/* Use SharedTable's top bar for search/filter, but render kanban below */}
          <SharedTable
            data={tableData}
            columns={tableColumns}
            filterableColumns={[
              { key: "status", label: "Status", type: "enum", options: STATUS_ORDER },
              { key: "assigneeName", label: "Assignee", type: "enum", options: ["Kevyn Hale", "Guillaume Alarie", "Cloelie Roy", "Sandeep Singh", "Ava Smith"] },
            ]}
            // Only render the top bar and filter panel, not the table body
            renderCard={() => null}
          />
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <div className="flex gap-4 overflow-x-auto pb-4 flex-1">
              {STATUS_ORDER.map(status => (
                <KanbanColumn
                  key={status}
                  status={status}
                  items={grouped[status]}
                />
              ))}
            </div>
          </DndContext>
        </>
      )}
    </div>
  );
}