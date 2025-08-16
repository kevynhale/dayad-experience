import React, { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, MoreVertical, Trash2, Copy } from 'lucide-react';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { useAccount } from '@/context/AccountContext';
import { ChatAssistant } from '@/data/chatAssistantsModel';

type ChatAssistantsTableProps = {
  chatAssistants: ChatAssistant[];
  onDelete: (assistantId: string) => void;
  onDuplicate: (assistantId: string) => void;
};

export function ChatAssistantsTable({ chatAssistants, onDelete, onDuplicate }: ChatAssistantsTableProps) {
  const { data } = useAccount();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(25);

  const inboxesByAssistant = useMemo(() => {
    const map = new Map<string, string[]>();
    data.inboxes.forEach(inbox => {
      if (inbox.settings.chatAssistant.assistantId) {
        if (!map.has(inbox.settings.chatAssistant.assistantId)) {
          map.set(inbox.settings.chatAssistant.assistantId, []);
        }
        map.get(inbox.settings.chatAssistant.assistantId)!.push(inbox.name);
      }
    });
    return map;
  }, [data.inboxes]);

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
              const assignedInboxes = inboxesByAssistant.get(assistant.id) || [];
              return (
                <TableRow key={assistant.id}>
                  <TableCell className="font-medium text-black">{assistant.name}</TableCell>
                  <TableCell>
                    <select className="border rounded-md px-3 py-2 w-64">
                      <option>{assignedInboxes.length > 0 ? `Assigned to ${assignedInboxes.length} inbox${assignedInboxes.length > 1 ? 'es' : ''}` : 'Assign to inbox...'}</option>
                    </select>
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