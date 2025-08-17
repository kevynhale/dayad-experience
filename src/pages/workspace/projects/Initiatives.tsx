import React, { useState, useMemo } from 'react';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { MessageSquare, Paperclip, Radio } from 'lucide-react';
import { SharedTable, ColumnDef } from '@/components/workspace/SharedTable';
import { WORKSPACE_INITIATIVES, Initiative, InitiativeStatus } from '@/data/workspaceInitiativesModel';
import { WORKSPACE_USERS } from '@/data/workspaceUsersModel';

function getInitials(name: string) {
  const parts = name.split(' ');
  if (parts.length > 1) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return (parts[0]?.substring(0, 2) || '').toUpperCase();
}

const columns: ColumnDef<Initiative>[] = [
  { accessorKey: 'jiraId', header: 'Key', cell: row => <span className="font-bold">{row.jiraId}</span> },
  { accessorKey: 'name', header: 'Summary', cell: row => <span>{row.name}</span> },
  { accessorKey: 'assignee', header: 'Assignee', cell: row => (
    <span className="flex items-center gap-2">
      <Avatar className="w-7 h-7">
        <AvatarImage src={row.assignee.avatar} />
        <AvatarFallback>{getInitials(`${row.assignee.firstName} ${row.assignee.lastName}`)}</AvatarFallback>
      </Avatar>
      {`${row.assignee.firstName} ${row.assignee.lastName}`}
    </span>
  )},
  { accessorKey: 'status', header: 'Status', cell: row => <Badge>{row.status}</Badge> },
];

const KanbanCard = (item: Initiative, { listeners, attributes, isDragging }: { listeners?: any; attributes?: any; isDragging?: boolean }) => {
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
        <div className="font-bold text-[#2c3e60] text-base leading-tight mb-1">{item.jiraId}</div>
        <div className="text-[15px] font-semibold text-[#22304a] mb-2 leading-snug">{item.name}</div>
        {item.epic && (
          <div className="flex items-center mb-1">
            <Radio className="w-4 h-4 text-gray-400 mr-1" />
            <a href="#" className="text-blue-600 font-medium hover:underline text-[15px] mr-1">{item.epic.id}</a>
            <span className="text-[15px] text-[#22304a]">{item.epic.title}</span>
          </div>
        )}
        <div className="flex items-center gap-2 mt-2 mb-1">
          <Avatar className="w-6 h-6">
            <AvatarImage src={item.assignee.avatar} />
            <AvatarFallback>{getInitials(`${item.assignee.firstName} ${item.assignee.lastName}`)}</AvatarFallback>
          </Avatar>
          <span className="inline-flex items-center justify-center w-6 h-6 rounded bg-purple-200">
            <MessageSquare className="w-4 h-4 text-purple-700" />
          </span>
          <span className="inline-flex items-center justify-center w-6 h-6 rounded bg-yellow-200">
            <Paperclip className="w-4 h-4 text-yellow-700" />
          </span>
        </div>
      </div>
    </div>
  );
};

export default function Initiatives() {
  const [initiatives, setInitiatives] = useState(WORKSPACE_INITIATIVES);

  const kanbanConfig = {
    groupBy: 'status' as keyof Initiative,
    groupOrder: ['PROBLEM DISCOVERY', 'PROBLEM DEFINITION', 'FOR APPROVAL', 'SOLUTION DESIGN', 'BLOCKED', 'IN PROGRESS', 'ROLLOUT', 'DONE'],
  };

  return (
    <div className="p-8 flex flex-col h-full">
      <SharedTable
        data={initiatives}
        columns={columns}
        renderKanbanCard={KanbanCard}
        kanbanConfig={kanbanConfig}
        onDataChange={setInitiatives}
        filterableColumns={[
          { key: "status", label: "Status", type: "enum", options: kanbanConfig.groupOrder },
          { key: "assignee", label: "Assignee", type: "enum", options: WORKSPACE_USERS.map(u => `${u.firstName} ${u.lastName}`) },
        ]}
      />
    </div>
  );
}