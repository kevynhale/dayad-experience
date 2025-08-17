import React, { useState } from 'react';
import { SharedTable, ColumnDef } from '@/components/workspace/SharedTable';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Link } from 'react-router-dom';
import { WORKSPACE_INITIATIVES, Initiative, InitiativeStatus } from '@/data/workspaceInitiativesModel';
import { WORKSPACE_USERS } from '@/data/workspaceUsersModel';
import { Button } from '@/components/ui/button';
import { List, LayoutDashboard, MessageSquare, Paperclip } from 'lucide-react';
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, useSortable, arrayMove } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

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

const KanbanCard = ({ item }: { item: Initiative }) => {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: item.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="bg-white p-3 rounded-md border shadow-sm mb-2 touch-none">
      <div className="font-semibold text-sm mb-2 text-gray-500">{item.jiraId}</div>
      <div className="font-medium text-base mb-2">{item.name}</div>
      {item.epic && (
        <div className="flex items-center gap-2 text-sm text-blue-600 mb-2">
          <div className="w-4 h-4 bg-gray-300 rounded-sm" />
          <span>{item.epic.id} {item.epic.title}</span>
        </div>
      )}
      <div className="flex items-center justify-between text-xs text-gray-500">
        <div className="flex items-center gap-2">
          <Avatar className="w-6 h-6">
            <AvatarImage src={item.assignee.avatar} />
            <AvatarFallback>{getInitials(item.assignee.firstName)}</AvatarFallback>
          </Avatar>
          <div className="flex items-center gap-1">
            <MessageSquare className="w-4 h-4" /> 0
          </div>
          <div className="flex items-center gap-1">
            <Paperclip className="w-4 h-4" /> 0
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-purple-200 rounded-sm" />
          <div className="w-4 h-4 bg-orange-200 rounded-sm" />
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
        <SortableContext items={initiatives.map(i => i.id)}>
          {initiatives.map(item => <KanbanCard key={item.id} item={item} />)}
        </SortableContext>
      </div>
    </div>
  );
};

export default function Initiatives() {
  const [view, setView] = useState<'kanban' | 'list'>('kanban');
  const [initiatives, setInitiatives] = useState(WORKSPACE_INITIATIVES);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }));

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      const oldIndex = initiatives.findIndex(i => i.id === active.id);
      const newIndex = initiatives.findIndex(i => i.id === over.id);
      if (oldIndex !== -1 && newIndex !== -1) {
        const newInitiatives = arrayMove(initiatives, oldIndex, newIndex);
        const draggedItem = newInitiatives[newIndex];
        const overItem = initiatives[newIndex]; // original item at this position
        draggedItem.status = overItem.status;
        setInitiatives(newInitiatives);
      }
    }
  };

  const groupedByStatus = initiatives.reduce((acc, initiative) => {
    const { status } = initiative;
    if (!acc[status]) {
      acc[status] = [];
    }
    acc[status].push(initiative);
    return acc;
  }, {} as Record<InitiativeStatus, Initiative[]>);

  const statusOrder: InitiativeStatus[] = ['PROBLEM DISCOVERY', 'PROBLEM DEFINITION', 'FOR APPROVAL', 'SOLUTION DESIGN', 'BLOCKED', 'IN PROGRESS', 'ROLLOUT', 'DONE'];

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
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <div className="flex gap-4 overflow-x-auto pb-4 flex-1">
            {statusOrder.map(status => (
              <KanbanColumn key={status} status={status} initiatives={groupedByStatus[status] || []} />
            ))}
          </div>
        </DndContext>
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