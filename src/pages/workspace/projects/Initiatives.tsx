import React from 'react';
import { SharedTable, ColumnDef } from '@/components/workspace/SharedTable';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Link } from 'react-router-dom';
import { WORKSPACE_INITIATIVES, Initiative, InitiativeStatus } from '@/data/workspaceInitiativesModel';
import { WORKSPACE_USERS } from '@/data/workspaceUsersModel';

function getInitials(name: string) {
  return name.split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase();
}

const columns: ColumnDef<Initiative>[] = [
  { accessorKey: 'name', header: 'Name', cell: row => <span className="font-medium">{row.name}</span> },
  { accessorKey: 'tier', header: 'Tier', cell: row => <Badge variant="secondary">{`Tier ${row.tier}`}</Badge> },
  { accessorKey: 'targetDate', header: 'Target Date', cell: row => row.targetDate.toLocaleDateString() },
  { accessorKey: 'jiraId', header: 'Jira ID', cell: row => <Link to={row.jiraLink} target="_blank" className="text-blue-600 hover:underline">{row.jiraId}</Link> },
  { accessorKey: 'assignee', header: 'Assignee', cell: row => (
    <span className="flex items-center gap-2">
      <Avatar className="w-7 h-7"><AvatarImage src={row.assignee.avatar} /><AvatarFallback>{getInitials(row.assignee.firstName)}</AvatarFallback></Avatar>
      {row.assignee.firstName} {row.assignee.lastName}
    </span>
  )},
  { accessorKey: 'components', header: 'Components', cell: row => <div className="flex flex-wrap gap-1">{row.components.map(c => <Badge key={c} variant="outline">{c}</Badge>)}</div> },
  { accessorKey: 'affectedProducts', header: 'Affected Products', cell: row => <div className="flex flex-wrap gap-1">{row.affectedProducts.map(p => <Badge key={p} variant="outline">{p}</Badge>)}</div> },
  { accessorKey: 'status', header: 'Status', cell: row => <Badge>{row.status}</Badge> },
  { accessorKey: 'orderNumber', header: 'Order', cell: row => row.orderNumber },
];

const KanbanCard = (item: Initiative) => (
  <div className="bg-white p-3 rounded-md border shadow-sm">
    <div className="font-semibold text-sm mb-2">{item.name}</div>
    <div className="flex items-center justify-between text-xs text-gray-500">
      <span>{item.jiraId}</span>
      <Avatar className="w-6 h-6">
        <AvatarImage src={item.assignee.avatar} />
        <AvatarFallback>{getInitials(item.assignee.firstName)}</AvatarFallback>
      </Avatar>
    </div>
  </div>
);

export default function Initiatives() {
  return (
    <div className="p-8 flex flex-col h-full">
      <h1 className="text-3xl font-bold mb-6">Initiatives</h1>
      <SharedTable
        data={WORKSPACE_INITIATIVES}
        columns={columns}
        renderCard={(item) => <div>{item.name}</div>}
        renderKanbanCard={KanbanCard}
        kanbanConfig={{
          groupBy: 'status',
          sortBy: 'orderNumber',
          groupOrder: ['Backlog', 'To Do', 'In Progress', 'In Review', 'Done'],
        }}
        filterableColumns={[
          { key: "tier", label: "Tier", type: "enum", options: ['1', '2', '3', '4', '5'] },
          { key: "targetDate", label: "Target Date", type: "date" },
          { key: "assignee", label: "Assignee", type: "enum", options: WORKSPACE_USERS.map(u => `${u.firstName} ${u.lastName}`) },
          { key: "components", label: "Components", type: "enum", options: ['Frontend', 'Backend', 'API', 'Mobile App', 'Database', 'Infrastructure'] },
          { key: "affectedProducts", label: "Affected Products", type: "enum", options: ['GoTo Connect', 'GoTo Webinar', 'GoTo App', 'Admin Center', 'Inbox'] },
        ]}
      />
    </div>
  );
}