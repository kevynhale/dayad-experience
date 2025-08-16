import React, { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, MoreVertical, Trash2, Copy, Link as LinkIcon, ChevronDown } from 'lucide-react';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { useAccount } from '@/context/AccountContext';
import { ChatAssistant } from '@/data/chatAssistantsModel';
import { Checkbox } from '@/components/ui/checkbox';

type ChatAssistantsTableProps = {
  chatAssistants: ChatAssistant[];
  onDelete: (assistantId: string) => void;
  onDuplicate: (assistantId: string) => void;
  onAssignToInbox: (assistantId: string, inboxId: number, assign: boolean) => void;
};

export function ChatAssistantsTable({ chatAssistants, onDelete, onDuplicate, onAssignToInbox }: ChatAssistantsTableProps) {
  const { data } = useAccount();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const [openPopoverId, setOpenPopoverId] = useState<string | null>(null);

  const filteredAssistants = chatAssistants.filter(a =>
    a.name.toLowerCase().includes(search.toLowerCase())
  );

  const total = filteredAssistants.length;
  const pageCount = Math.ceil(total / rowsPerPage);
  const pagedAssistants = filteredAssistants.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  return (
    <div className="flex flex-col h-full">
      <div className="relative w-72 mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <Input
          placeholder="Search..."
          className="pl-10 bg-gray-100 rounded-md border-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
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
            {pagedAssistants.map(assistant => {
              const assignedInboxes = data.inboxes.filter(inbox => inbox.settings.chatAssistant.assistantId === assistant.id);
              const assignedCount = assignedInboxes.length;
              const dropdownLabel = assignedCount > 0 ? `Assigned to ${assignedCount} inbox${assignedCount > 1 ? 'es' : ''}` : 'Assign to inbox...';

              return (
                <TableRow key={assistant.id}>
                  <TableCell className="font-medium text-black">{assistant.name}</TableCell>
                  <TableCell>
                    <Popover open={openPopoverId === assistant.id} onOpenChange={(isOpen) => setOpenPopoverId(isOpen ? assistant.id : null)}>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-64 justify-between">
                          {dropdownLabel}
                          <ChevronDown className="w-4 h-4" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-80 p-2" align="start">
                        <div className="max-h-60 overflow-y-auto">
                          {data.inboxes.map(inbox => {
                            const isAssignedToCurrent = inbox.settings.chatAssistant.assistantId === assistant.id;
                            const isAssignedToOther = inbox.settings.chatAssistant.assistantId !== null && !isAssignedToCurrent;
                            
                            return (
                              <div key={inbox.id} className="flex items-center p-2 rounded hover:bg-gray-100">
                                <Checkbox
                                  id={`inbox-${assistant.id}-${inbox.id}`}
                                  checked={isAssignedToCurrent}
                                  disabled={isAssignedToOther}
                                  onCheckedChange={(checked) => {
                                    onAssignToInbox(assistant.id, inbox.id, !!checked);
                                  }}
                                />
                                <label htmlFor={`inbox-${assistant.id}-${inbox.id}`} className={`ml-2 flex-1 text-sm ${isAssignedToOther ? 'text-gray-400' : ''}`}>
                                  {inbox.name}
                                </label>
                                {isAssignedToOther && <LinkIcon className="w-4 h-4 text-gray-400" />}
                              </div>
                            );
                          })}
                        </div>
                      </PopoverContent>
                    </Popover>
                  </TableCell>
                  <TableCell>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="ghost" size="icon" className="w-8 h-8">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-40 p-1">
                        <Button variant="ghost" className="w-full justify-start" onClick={() => onDuplicate(assistant.id)}>
                          <Copy className="w-4 h-4 mr-2" />
                          Duplicate
                        </Button>
                        <Button variant="ghost" className="w-full justify-start text-red-600 hover:text-red-600 hover:bg-red-50" onClick={() => onDelete(assistant.id)}>
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </Button>
                      </PopoverContent>
                    </Popover>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-between mt-4 text-sm">
        <div>
          Rows per page:
          <select
            value={rowsPerPage}
            onChange={(e) => setRowsPerPage(Number(e.target.value))}
            className="ml-2 border rounded-md px-2 py-1"
          >
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
        </div>
        <div>{`${(page - 1) * rowsPerPage + 1}-${Math.min(page * rowsPerPage, total)} of ${total}`}</div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>&lt;</Button>
          <span>Page {page} of {pageCount}</span>
          <Button variant="ghost" size="sm" onClick={() => setPage(p => Math.min(pageCount, p + 1))} disabled={page === pageCount}>&gt;</Button>
        </div>
      </div>
    </div>
  );
}