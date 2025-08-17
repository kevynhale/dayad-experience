import React, { useState } from 'react';
import { SharedTable, ColumnDef } from '@/components/workspace/SharedTable';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Link } from 'react-router-dom';
import { WORKSPACE_INITIATIVES, Initiative, InitiativeStatus } from '@/data/workspaceInitiativesModel';
import { WORKSPACE_USERS } from '@/data/workspaceUsersModel';
import { Button } from '@/components/ui/button';
import { List, LayoutDashboard, MessageSquare, Paperclip, Radio } from 'lucide-react';

function getInitials(name: string) {
  const parts = name.split(' ');
  if (parts.length > 1) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return (parts[0]?.substring(0, 2) || '').toUpperCase();
}

const columns: ColumnDef<Initiative>[] = [
  { accessorKey: 'name', header: 'Name', cell: row => <span className="font-medium">{row.name}</span> },
  { accessorKey: 'tier', header: 'Tier', cell: row => <Badge variant="secondary">{`Tier ${row.tier}`}</Badge> },
  { accessorKey: 'targetDate', header: 'Target Date', cell: row => row.targetDate.toLocaleDateString() },
  { accessorKey: 'jiraId', header: 'Jira ID', cell: row => <Link to={row.jiraLink} target="_blank" className="text-blue-600 hover:underline">{row.jiraId}</Link> },
  { accessorKey: 'assignee', header: 'Assignee', cell: row => (
    <span className="flex items-center gap-2">
      <Avatar className="w-7 h-7"><AvatarImage src={row.assignee.avatar} /><AvatarFallback>{getInitials(row.assignee.firstName + ' ' + row.assignee.lastName)}</AvatarFallback></Avatar>
      {row.assignee.firstName} {row.assignee.lastName}
    </span>
  )},
  { accessorKey: 'status', header: 'Status', cell: row => <Badge>{row.status}</Badge> },
];

const KanbanCard = ({ item }: { item: Initiative }) => {
  // Epic info
  const epic = item.epic;
  // Dots row (16 dots, active = 3rd for demo)
  const dots = Array.from({ length: 16 });
  return (
    <div
      className="bg-white rounded-lg border shadow-sm mb-2 relative"
      style={{
        borderLeft: '4px solid #2563eb',
        minWidth: 220,
        maxWidth: 260,
        boxShadow: '0 2px 8px 0 rgba(60,60,60,0.10)',
        padding: 0,
      }}
    >
      <div className="p-3 pb-2">
        <div className="font-bold text-[#2c3e60] text-base leading-tight mb-1">{item.jiraId}</div>
        <div className="text-[15px] font-semibold text-[#22304a] mb-2 leading-snug">{item.name}</div>
        {/* Epic row */}
        {epic ? (
          <div className="flex items-center mb-1">
            <Radio className="w-4 h-4 text-gray-400 mr-1" />
            <a
              href={`#`}
              className="text-blue-600 font-medium hover:underline text-[15px] mr-1"
              style={{ lineHeight: 1.1 }}
              tabIndex={0}
            >
              {epic.id}
            </a>
            <span className="text-[15px] text-[#22304a]">{epic.title}</span>
          </div>
        ) : (
          <div className="italic text-gray-400 mb-1">None</div>
        )}
        {/* Priority row */}
        <div className="italic text-gray-400 mb-1">{item.priority || "None"}</div>
        {/* Assignee, icons row */}
        <div className="flex items-center gap-2 mt-2 mb-1">
          <Avatar className="w-6 h-6">
            <AvatarImage src={item.assignee.avatar} />
            <AvatarFallback>{getInitials(item.assignee.firstName + ' ' + item.assignee.lastName)}</AvatarFallback>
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

const KanbanColumn = ({ status, initiatives }: { status: InitiativeStatus, initiatives: Initiative[] }) => {
  return (
    <div className="w-72 flex-shrink-0 bg-gray-100 rounded-lg flex flex-col">
      <h3 className="font-semibold p-3 border-b text-sm text-gray-500">{status} {initiatives.length} OF {initiatives.length}</h3>
      <div className="p-2 space-y-2 overflow-y-auto flex-1">
        {initiatives.map(item => <KanbanCard key={item.id} item={item} />)}
      </div>
    </div>
  );
};

export default function Initiatives() {
  const [view, setView] = useState<'kanban' | 'list'>('kanban');
  const [initiatives, setInitiatives] = useState(WORKSPACE_INITIATIVES);

  const groupedByStatus = initiatives.reduce((acc, initiative) => {
    const { status } = initiative;
    if (!acc[status]) {
      acc[status] = [];
    }
    acc[status].push(initiative);
    return acc;
  }, {} as Record<InitiativeStatus, Initiative[]>);

  const statusOrder: InitiativeStatus[] = [
    'PROBLEM DISCOVERY', 'PROBLEM DEFINITION', 'FOR APPROVAL', 'SOLUTION DESIGN', 'BLOCKED', 'IN PROGRESS', 'ROLLOUT', 'DONE'
  ];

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
            <KanbanColumn key={status} status={status} initiatives={groupedByStatus[status] || []} />
          ))}
        </div>
      ) : (
        <SharedTable
          data={initiatives}
          columns={columns}
          filterableColumns={[
            { key: "tier", label: "Tier", type: "enum", options: ['1', '2', '3', '4', '5'] },
            { key: "targetDate", label: "Target Date", type: "date" },
            { key: "assignee", label: "Assignee", type: "enum", options: WORKSPACE_USERS.map(u => `${u.firstName} ${u.lastName}`) },
            { key: "components", label: "Components", type: "enum", options: ['Frontend', 'Backend', 'API', 'Mobile App', 'Database', 'Infrastructure'] },
            { key: "affectedProducts", label: "Affected Products", type: "enum", options: ['GoTo Connect', 'GoTo Webinar', 'GoTo App', 'Admin Center', 'Inbox'] },
          ]}
        />
      )}
    </div>
  );
}