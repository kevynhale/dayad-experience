import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search } from 'lucide-react';
import { ContactGroup } from '@/data/contactGroupsModel';

export function ContactGroupsTable({ groups }: { groups: ContactGroup[] }) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const navigate = useNavigate();

  const filteredGroups = groups.filter(g =>
    g.name.toLowerCase().includes(search.toLowerCase()) ||
    g.createdBy.toLowerCase().includes(search.toLowerCase())
  );

  const total = filteredGroups.length;
  const pageCount = Math.ceil(total / rowsPerPage);
  const pagedGroups = filteredGroups.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  return (
    <div className="flex flex-col h-full">
      <div className="relative w-72 mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <Input
          placeholder="Search"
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
              <TableHead>Date created</TableHead>
              <TableHead>Created by</TableHead>
              <TableHead>Number of contacts</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pagedGroups.map(group => (
              <TableRow key={group.id} onClick={() => navigate(`/people/contact-groups/${group.id}`)} className="cursor-pointer">
                <TableCell className="font-medium text-black">{group.name}</TableCell>
                <TableCell className="text-black">{group.dateCreated.toLocaleDateString()}</TableCell>
                <TableCell className="text-black">{group.createdBy}</TableCell>
                <TableCell className="text-black">{group.contacts.length}</TableCell>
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