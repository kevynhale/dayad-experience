import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, SlidersHorizontal, Users as UsersIcon } from "lucide-react";
import { INITIAL_USERS } from "@/data/initialModel";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

// Helper to generate a unique 4-digit extension number
function generateUniqueExtensions(count: number): string[] {
  const used = new Set<string>();
  const exts: string[] = [];
  while (exts.length < count) {
    const ext = (Math.floor(1000 + Math.random() * 9000)).toString();
    if (!used.has(ext)) {
      used.add(ext);
      exts.push(ext);
    }
  }
  return exts;
}

// Helper to pick random users
function pickRandomUsers(users: typeof INITIAL_USERS, n: number, excludeIds: number[] = []) {
  const pool = users.filter(u => !excludeIds.includes(u.id));
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, n);
}

// Generate 20–40 direct extensions
const EXT_COUNT = Math.floor(20 + Math.random() * 21);
const EXT_NUMBERS = generateUniqueExtensions(EXT_COUNT);

const usersPool = [...INITIAL_USERS];
const userCount = usersPool.length;
const assignedCount = Math.floor(EXT_COUNT * 0.8);

const directExtensions = EXT_NUMBERS.map((ext, idx) => {
  if (idx < assignedCount) {
    // Assign to a real user
    const user = usersPool[idx % userCount];
    // 40% chance to have secondaries (1–3)
    let secondaries: typeof INITIAL_USERS = [];
    if (Math.random() < 0.4) {
      secondaries = pickRandomUsers(usersPool, Math.floor(1 + Math.random() * 3), [user.id]);
    }
    return {
      extension: ext,
      name: user.name,
      primary: user,
      secondary: secondaries,
      omit: Math.random() < 0.2,
    };
  } else {
    // Unassigned
    return {
      extension: ext,
      name: `Unassigned ext ${ext}`,
      primary: null,
      secondary: [],
      omit: Math.random() < 0.2,
    };
  }
});

const PAGE_SIZE_OPTIONS = [25, 50, 100];

export function DirectExtensionsTable() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(PAGE_SIZE_OPTIONS[0]);
  const [sortAsc, setSortAsc] = useState(true);

  // Search and sort
  const filtered = directExtensions.filter(
    (row) =>
      row.extension.toLowerCase().includes(search.toLowerCase()) ||
      row.name.toLowerCase().includes(search.toLowerCase())
  );
  const sorted = [...filtered].sort((a, b) => {
    if (sortAsc) return a.extension.localeCompare(b.extension, undefined, { numeric: true });
    return b.extension.localeCompare(a.extension, undefined, { numeric: true });
  });
  const total = sorted.length;
  const pageCount = Math.ceil(total / rowsPerPage);
  const paged = sorted.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  const rowPad = "py-4";
  const cellPad = "px-2";

  return (
    <div className="flex flex-col h-full min-h-0 w-full" style={{ minHeight: "100vh" }}>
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
                aria-label="Export"
              >
                <Download className="w-5 h-5" />
              </Button>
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
          <div className="flex flex-col flex-1 min-h-0 pb-0 min-w-0">
            <div
              className="flex-1 min-h-0 rounded overflow-x-auto w-full max-w-full min-w-0 bg-white"
              style={{
                transition: "max-width 0.3s cubic-bezier(.4,1,.4,1)",
                maxHeight: "100%",
                overflowY: "auto",
              }}
            >
              <table className="w-full text-sm" style={{ minWidth: 900 }}>
                <thead className="bg-white z-10">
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
                    <th className={`${cellPad} ${rowPad} text-left min-w-[180px] font-bold bg-white`}>
                      Name
                    </th>
                    <th className={`${cellPad} ${rowPad} text-left min-w-[220px] font-bold bg-white`}>
                      Assigned as primary to
                    </th>
                    <th className={`${cellPad} ${rowPad} text-left min-w-[220px] font-bold bg-white`}>
                      Assigned as secondary to
                    </th>
                    <th className={`${cellPad} ${rowPad} text-left min-w-[120px] font-bold bg-white`}>
                      Omit from directory
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {paged.length === 0 && (
                    <tr>
                      <td colSpan={5} className="text-center py-8 text-gray-400 border-b border-gray-200">
                        No direct extensions found.
                      </td>
                    </tr>
                  )}
                  {paged.map((row, idx) => (
                    <tr
                      key={row.extension + row.name}
                      className="border-b border-gray-200 hover:bg-gray-50 transition"
                      tabIndex={0}
                      style={{ userSelect: "none" }}
                    >
                      <td className={`${cellPad} ${rowPad} text-black`}>{row.extension}</td>
                      <td className={`${cellPad} ${rowPad} text-black`}>{row.name}</td>
                      <td className={`${cellPad} ${rowPad}`}>
                        {row.primary ? (
                          <div className="flex items-center gap-2">
                            <Avatar className="w-7 h-7">
                              {row.primary.avatar ? (
                                <AvatarImage src={row.primary.avatar} alt={row.primary.name} />
                              ) : (
                                <AvatarFallback>
                                  {row.primary.name
                                    .split(" ")
                                    .map((n: string) => n[0])
                                    .join("")
                                    .slice(0, 2)
                                    .toUpperCase()}
                                </AvatarFallback>
                              )}
                            </Avatar>
                            <div className="flex flex-col">
                              <span className="font-medium text-black">{row.primary.name}</span>
                              {row.primary.email && (
                                <span className="text-xs text-gray-500 truncate max-w-[180px]">{row.primary.email}</span>
                              )}
                            </div>
                          </div>
                        ) : (
                          <span>-</span>
                        )}
                      </td>
                      <td className={`${cellPad} ${rowPad}`}>
                        {row.secondary && row.secondary.length > 0 ? (
                          <div className="flex items-center gap-2">
                            {row.secondary.slice(0, 3).map((user: any) => (
                              <Avatar key={user.id} className="w-7 h-7 -ml-2 first:ml-0 border-2 border-white">
                                {user.avatar ? (
                                  <AvatarImage src={user.avatar} alt={user.name} />
                                ) : (
                                  <AvatarFallback>
                                    {user.name
                                      .split(" ")
                                      .map((n: string) => n[0])
                                      .join("")
                                      .slice(0, 2)
                                      .toUpperCase()}
                                  </AvatarFallback>
                                )}
                              </Avatar>
                            ))}
                            {row.secondary.length > 3 && (
                              <span className="text-xs text-gray-500 ml-2">+{row.secondary.length - 3}</span>
                            )}
                          </div>
                        ) : (
                          <span>-</span>
                        )}
                      </td>
                      <td className={`${cellPad} ${rowPad}`}>
                        {row.omit ? "Yes" : "No"}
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