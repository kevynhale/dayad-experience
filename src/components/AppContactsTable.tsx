import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search } from "lucide-react";
import { Contact } from "@/data/contactsModel";

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function AppContactsTable({ contacts, onRowClick }: { contacts: Contact[], onRowClick: (contact: Contact) => void }) {
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("all");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(25);

  const filteredContacts = contacts
    .filter(c => {
      if (tab === 'company') return c.type === 'Company';
      if (tab === 'shared') return c.type === 'Shared';
      if (tab === 'private') return c.type === 'Private';
      return true;
    })
    .filter(c => 
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => a.name.localeCompare(b.name));

  const total = filteredContacts.length;
  const pageCount = Math.ceil(total / rowsPerPage);
  const pagedContacts = filteredContacts.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  return (
    <div className="flex flex-col h-full">
      <div className="mb-4">
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList className="bg-transparent p-0 space-x-2 h-auto">
            <TabsTrigger value="all" className="px-4 py-1.5 rounded-full text-sm font-medium data-[state=active]:bg-[#1b8756] data-[state=active]:text-white data-[state=inactive]:bg-gray-100 data-[state=inactive]:text-gray-800 data-[state=inactive]:hover:bg-gray-200">All</TabsTrigger>
            <TabsTrigger value="company" className="px-4 py-1.5 rounded-full text-sm font-medium data-[state=active]:bg-[#1b8756] data-[state=active]:text-white data-[state=inactive]:bg-gray-100 data-[state=inactive]:text-gray-800 data-[state=inactive]:hover:bg-gray-200">Company contacts</TabsTrigger>
            <TabsTrigger value="shared" className="px-4 py-1.5 rounded-full text-sm font-medium data-[state=active]:bg-[#1b8756] data-[state=active]:text-white data-[state=inactive]:bg-gray-100 data-[state=inactive]:text-gray-800 data-[state=inactive]:hover:bg-gray-200">Shared contacts</TabsTrigger>
            <TabsTrigger value="private" className="px-4 py-1.5 rounded-full text-sm font-medium data-[state=active]:bg-[#1b8756] data-[state=active]:text-white data-[state=inactive]:bg-gray-100 data-[state=inactive]:text-gray-800 data-[state=inactive]:hover:bg-gray-200">Private contacts</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      <div className="relative w-72 mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <Input 
          placeholder="Search contact" 
          className="pl-10 bg-gray-100 rounded-md border-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="flex-1 overflow-y-auto border border-gray-200 rounded-lg">
        <Table>
          <TableHeader className="sticky top-0 bg-white">
            <TableRow>
              <TableHead className="w-[50px]"><input type="checkbox" className="w-4 h-4" /></TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Phone number</TableHead>
              <TableHead>Email address</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pagedContacts.map(contact => (
              <TableRow key={contact.id} onClick={() => onRowClick(contact)} className="cursor-pointer">
                <TableCell><input type="checkbox" className="w-4 h-4" onClick={(e) => e.stopPropagation()} /></TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src={contact.avatar} />
                      <AvatarFallback>{getInitials(contact.name)}</AvatarFallback>
                    </Avatar>
                    <span className="font-medium text-black">{contact.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-black">{contact.type}</TableCell>
                <TableCell className="text-black">{contact.phone}</TableCell>
                <TableCell className="text-black">{contact.email}</TableCell>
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