import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal } from "lucide-react";
import { VIRTUAL_FAX_MODEL } from "@/data/extensionsModel";

const PAGE_SIZE_OPTIONS = [25, 50, 100];

export function VirtualFaxTable() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(PAGE_SIZE_OPTIONS[0]);
  const [sortAsc, setSortAsc] = useState(true);

  // Search and sort
  const filtered = VIRTUAL_FAX_MODEL.filter(
    (row) =>
      row.extension.toLowerCase().includes(search.toLowerCase()) ||
      row.name.toLowerCase().includes(search.toLowerCase())
  );
  const sorted = [...filtered].sort((a, b) => {
    if (sortAsc) return a.extension.localeCompare(b.extension);
    return b.extension.localeCompare(a.extension);
  });
  const total = sorted.length;
  const pageCount = Math.ceil(total / rowsPerPage);
  const paged = sorted.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  const rowPad = "py-4";
  const cellPad = "px-2";

  return (
    <div className="flex flex-col h-full min-h-0 w-full">
      {/* Table area */}
      <div className="flex-1 min-h-0 flex flex-col">
        <div className="flex flex-col min-h-0 min-w-0 h-full transition-all duration-300 ease-in-out">
          {/* Search and actions bar */}
          <div className="flex items-center w-full min-h-[40px] mb-2">
            <div className="relative w-56">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeWidth="2" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"/>
                </svg>
              </span>
              <input
                className="w-full pl-10 pr-3 py-2 rounded bg-gray-100 text-gray-700 placeholder-gray-500 focus:outline-none focus:bg-gray-100 border-0 shadow-none"
                placeholder="Search..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                type="text"
                aria-label="Search"
                style={{ fontSize: 16 }}
              />
            </div>
            <div className="flex-1" />
            <div className="flex items-center gap-0">
              <Button
                variant="ghost"
                size="icon"
                className="text-black p-0.5 w-8 h-8 hover:bg-transparent focus:bg-transparent"
                aria-label="Modify table"
              >
                <SlidersHorizontal className="w-5 h-5" />
              </Button>
            </div>
          </div>
          {/* Table */}
          <div className="flex flex-col flex-1 min-h-0 pb-0 min-w-0 overflow-y-auto">
            <div
              className="flex-1 min-h-0 rounded overflow-x-auto w-full max-w-full min-w-0 bg-white"
              style={{
                transition: "max-width 0.3s cubic-bezier(.4,1,.4,1)",
              }}
            >
              <table className="w-full text-sm" style={{ minWidth: 700 }}>
                <thead className="sticky top-0 z-20 bg-white">
                  <tr className="border-t border-b border-gray-200">
                    <th className={`${cellPad} ${rowPad} text-left min-w-[100px] font-bold bg-white`}>
                      <button
                        type="button"
                        className="flex items-center gap-1 font-bold bg-transparent border-0 p-0 m-0"
                        onClick={() => setSortAsc((v) => !v)}
                        aria-label="Sort by extension"
                      >
                        <span className="font-bold">{sortAsc ? "↑" : "↓"}</span>
                        Extension
                      </button>
                    </th>
                    <th className={`${cellPad} ${rowPad} text-left min-w-[180<dyad-write path="src/components/SharedVoicemailTable.tsx" description="Make the header row sticky for vertical scrolling.">
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal } from "lucide-react";
import { SHARED_VOICEMAIL_MODEL } from "@/data/extensionsModel";

const PAGE_SIZE_OPTIONS = [25, 50, 100];

export function SharedVoicemailTable() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(PAGE_SIZE_OPTIONS[0]);
  const [sortAsc, setSortAsc] = useState(true);

  // Search and sort
  const filtered = SHARED_VOICEMAIL_MODEL.filter(
    (row) =>
      row.extension.toLowerCase().includes(search.toLowerCase()) ||
      row.name.toLowerCase().includes(search.toLowerCase())
  );
  const sorted = [...filtered].sort((a, b) => {
    if (sortAsc) return a.extension.localeCompare(b.extension);
    return b.extension.localeCompare(a.extension);
  });
  const total = sorted.length;
  const pageCount = Math.max(1, Math.ceil(total / rowsPerPage));
  const paged = sorted.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  const rowPad = "py-4";
  const cellPad = "px-2";

  return (
    <div className="flex flex-col h-full min-h-0 w-full">
      {/* Table area */}
      <div className="flex-1 min-h-0 flex flex-col">
        <div className="flex flex-col min-h-0 min-w-0 h-full transition-all duration-300 ease-in-out">
          {/* Search and actions bar */}
          <div className="flex items-center w-full min-h-[40px] mb-2">
            <div className="relative w-56">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeWidth="2" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"/>
                </svg>
              </span>
              <input
                className="w-full pl-10 pr-3 py-2 rounded bg-gray-100 text-gray-700 placeholder-gray-500 focus:outline-none focus:bg-gray-100 border-0 shadow-none"
                placeholder="Search..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                type="text"
                aria-label="Search"
                style={{ fontSize: 16 }}
              />
            </div>
            <div className="flex-1" />
            <div className="flex items-center gap-0">
              <Button
                variant="ghost"
                size="icon"
                className="text-black p-0.5 w-8 h-8 hover:bg-transparent focus:bg-transparent"
                aria-label="Modify table"
              >
                <SlidersHorizontal className="w-5 h-5" />
              </Button>
            </div>
          </div>
          {/* Table */}
          <div className="flex flex-col flex-1 min-h-0 pb-0 min-w-0 overflow-y-auto">
            <div
              className="flex-1 min-h-0 rounded overflow-x-auto w-full max-w-full min-w-0 bg-white"
              style={{
                transition: "max-width 0.3s cubic-bezier(.4,1,.4,1)",
              }}
            >
              <table className="w-full text-sm" style={{ minWidth: 700 }}>
                <thead className="sticky top-0 z-20 bg-white">
                  <tr className="border-t border-b border-gray-200">
                    <th className={`${cellPad} ${rowPad} text-left min-w-[100px] font-bold bg-white`}>
                      <button
                        type="button"
                        className="flex items-center gap-1 font-bold bg-transparent border-0 p-0 m-0"
                        onClick={() => setSortAsc((v) => !v)}
                        aria-label="Sort by extension"
                      >
                        <span className="font-bold">{sortAsc ? "↑" : "↓"}</span>
                        Extension
                      </button>
                    </th>
                    <th className={`${cellPad} ${rowPad} text-left min-w-[180px] font-bold bg-white`}>Name</th>
                    <th className={`${cellPad} ${rowPad} text-left min-w-[120px] font-bold bg-white`}>Omit from directory</th>
                  </tr>
                </thead>
                <tbody>
                  {paged.length === 0 && (
                    <tr>
                      <td colSpan={3} className="text-center py-8 text-gray-400">
                        No shared voicemail found.
                      </td>
                    </tr>
                  )}
                  {paged.map((row, idx) => (
                    <tr
                      key={row.extension + row.name}
                      className="border-b border-gray-100 hover:bg-gray-50 transition"
                      tabIndex={0}
                      style={{ userSelect: "none" }}
                    >
                      <td className={`${cellPad} ${rowPad} text-black`}>{row.extension}</td>
                      <td className={`${cellPad} ${rowPad} text-black`}>{row.name}</td>
                      <td className={`${cellPad} ${rowPad}`}>
                        {row.omitFromDirectory ? (
                          <span className="text-black font-medium">Yes</span>
                        ) : (
                          <span className="text-black">No</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      {/* Pagination */}
      <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-20 flex items-center justify-between mt-2 flex-wrap gap-2 px-0 py-3" style={{ minHeight: 56 }}>
        <div className="flex items-center gap-2 pl-2">
          <span className="text-sm text-gray-600">Rows per page</span>
          <select
            className="border border-gray-300 rounded px-2 py-1 text-sm bg-white text-gray-900"
            value={rowsPerPage}
            onChange={e => {
              setRowsPerPage(Number(e.target.value));
              setPage(1);
            }}
          >
            {PAGE_SIZE_OPTIONS.map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>
        <div className="text-sm text-gray-600">
          {total === 0
            ? "0"
            : `${(page - 1) * rowsPerPage + 1}-${Math.min(page * rowsPerPage, total)} of ${total}`}
        </div>
        <div className="flex items-center gap-1 pr-2">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full text-black"
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M15 19l-7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Button>
          <span className="text-sm text-black">{`Page ${pageCount === 0 ? 0 : page}/${pageCount || 1}`}</span>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full text-black"
            disabled={page === pageCount || pageCount === 0}
            onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Button>
        </div>
      </div>
    </div>
  );
}