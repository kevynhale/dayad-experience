import React, { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, MoreVertical, Trash2, Copy, Link as LinkIcon, Check } from 'lucide-react';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { useAccount } from '@/context/AccountContext';
import { ChatAssistant } from '@/data/chatAssistantsModel';
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';

type ChatAssistantsTableProps = {
  chatAssistants: ChatAssistant[];
  onDelete: (assistantId: string) => void;
  onDuplicate: (assistantId: string) => void;
  onAssign: (assistantId: string, inboxIds: number[]) => void;
};

function AssignToInboxDropdown({
  assistant,
  allInboxes,
  onAssign,
  chatAssistants = [],
}: {
  assistant: ChatAssistant;
  allInboxes: any[];
  onAssign: (inboxIds: number[]) => void;
  chatAssistants?: ChatAssistant[];
}) {
  const [open, setOpen] = useState(false);
  const assignedInboxIds = useMemo(() => {
    return allInboxes.filter(inbox => inbox.settings.chatAssistant.assistantId === assistant.id).map(inbox => inbox.id);
  }, [allInboxes, assistant.id]);

  const [selectedInboxIds, setSelectedInboxIds] = useState<number[]>(assignedInboxIds);

  const handleToggleInbox = (inboxId: number) => {
    const newSelection = selectedInboxIds.includes(inboxId)
      ? selectedInboxIds.filter(id => id !== inboxId)
      : [...selectedInboxIds, inboxId];
    setSelectedInboxIds(newSelection);
  };

  const handleApply = () => {
    onAssign(selectedInboxIds);
    setOpen(false);
  };

  const otherAssistantsByInbox = useMemo(() => {
    const map = new Map<number, string>();
    allInboxes.forEach(inbox => {
      if (
        inbox.settings.chatAssistant.assistantId &&
        inbox.settings.chatAssistant.assistantId !== assistant.id
      ) {
        const otherAssistant = chatAssistants.find(
          a => a.id === inbox.settings.chatAssistant.assistantId
        );
        if (otherAssistant) {
          map.set(inbox.id, otherAssistant.name);
        }
      }
    });
    return map;
  }, [allInboxes, assistant.id, chatAssistants]);

  const triggerText =
    assignedInboxIds.length > 0
      ? `Assigned to ${assignedInboxIds.length} inbox${assignedInboxIds.length > 1 ? 'es' : ''}`
      : 'Assign to inbox...';

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" className="w-64 justify-between">
          {triggerText}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0">
        <div className="p-2 max-h-72 overflow-y-auto">
          {allInboxes.map(inbox => {
            const otherAssistantName = otherAssistantsByInbox.get(inbox.id);
            const isChecked = selectedInboxIds.includes(inbox.id);
            const item = (
              <label key={inbox.id} className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4"
                  checked={isChecked}
                  onChange={() => handleToggleInbox(inbox.id)}
                />
                <span className="flex-1">{inbox.name}</span>
                {otherAssistantName && (
                  <LinkIcon className="w-4 h-4 text-gray-400" />
                )}
              </label>
            );

            if (otherAssistantName) {
              return (
                <TooltipProvider key={inbox.id}>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      {item}
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>
                        By selecting this inbox you will replace {otherAssistantName} as the assigned chat assistant.
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              );
            }
            return item;
          })}
        </div>
        <div className="p-2 border-t flex justify-end">
          <Button size="sm" onClick={handleApply}>
            Apply
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export function ChatAssistantsTable({
  chatAssistants,
  onDelete,
  onDuplicate,
  onAssign,
}: ChatAssistantsTableProps) {
  const { data } = useAccount();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(25);

  const filteredAssistants = chatAssistants.filter(a =>
    a.name.toLowerCase().includes(search.toLowerCase())
  );

  const total = filteredAssistants.length;
  const pageCount = Math.ceil(total / rowsPerPage);
  const pagedAssistants = filteredAssistants.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  const handleAssign = (assistantId: string, inboxIds: number[]) => {
    onAssign(assistantId, inboxIds);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="relative w-72 mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <Input
          placeholder="Search..."
          className="pl-10 bg-gray-100 rounded-md border-none"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>
      <div className="flex-1 overflow-y-auto border border-gray-200 rounded-lg">
        <Table>
          <TableHeader className="sticky top-0 bg-white">
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Assign to inbox</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pagedAssistants.map(assistant => (
              <TableRow key={assistant.id}>
                <TableCell className="font-medium text-black">{assistant.name}</TableCell>
                <TableCell>
                  <AssignToInboxDropdown
                    assistant={assistant}
                    allInboxes={data.inboxes}
                    onAssign={inboxIds => handleAssign(assistant.id, inboxIds)}
                    chatAssistants={chatAssistants}
                  />
                </TableCell>
                <TableCell>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="ghost" size="icon" className="w-8 h-8">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-40 p-1">
                      <Button
                        variant="ghost"
                        className="w-full justify-start"
                        onClick={() => onDuplicate(assistant.id)}
                      >
                        <Copy className="w-4 h-4 mr-2" />
                        Duplicate
                      </Button>
                      <Button
                        variant="ghost"
                        className="w-full justify-start text-red-600 hover:text-red-600 hover:bg-red-50"
                        onClick={() => onDelete(assistant.id)}
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </Button>
                    </PopoverContent>
                  </Popover>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-between mt-4 text-sm">
        <div>
          Rows per page:
          <select
            value={rowsPerPage}
            onChange={e => setRowsPerPage(Number(e.target.value))}
            className="ml-2 border rounded-md px-2 py-1"
          >
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
        </div>
        <div>
          {`${(page - 1) * rowsPerPage + 1}-${Math.min(
            page * rowsPerPage,
            total
          )} of ${total}`}
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
          >
            &lt;
          </Button>
          <span>
            Page {page} of {pageCount}
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setPage(p => Math.min(pageCount, p + 1))}
            disabled={page === pageCount}
          >
            &gt;
          </Button>
        </div>
      </div>
    </div>
  );
}