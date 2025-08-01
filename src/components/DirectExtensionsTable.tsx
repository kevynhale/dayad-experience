import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Download,
  SlidersHorizontal,
  Users as UsersIcon,
} from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

const PAGE_SIZE_OPTIONS = [25, 50, 100];

type DirectExtensionRow = {
  extension: string;
  name: string;
  assignedPrimary?: {
    name: string;
    email: string;
    avatar?: string;
  };
  assignedSecondary?: {
    count: number;
  };
  omitFromDirectory: boolean;
};

const MOCK_DATA: DirectExtensionRow[] = [
  {
    extension: "0001",
    name: "Janelle Parkinson",
    assignedPrimary: {
      name: "Janelle Parkinson",
      email: "jannomail@gmail.com",
      avatar: "",
    },
    assignedSecondary: undefined,
    omitFromDirectory: true,
  },
  {
    extension: "0002",
    name: "Francesca Gutierrez",
    assignedPrimary: undefined,
    assignedSecondary: undefined,
    omitFromDirectory: false,
  },
  {
    extension: "0003",
    name: "Maximo Arias",
    assignedPrimary: {
      name: "Maximo Arias",
      email: "maximo.arias@goto.com",
      avatar: "",
    },
    assignedSecondary: undefined,
    omitFromDirectory: false,
  },
  {
    extension: "0004",
    name: "coco coco",
    assignedPrimary: {
      name: "Cohan Carpentiersuperlongsuperlongsuperlongsuperlong",
      email: "cohan.carpentier@logmein.com",
      avatar: "",
    },
    assignedSecondary: undefined,
    omitFromDirectory: false,
  },
  {
    extension: "0008",
    name: "Keith Brinkerhoff",
    assignedPrimary: undefined,
    assignedSecondary: undefined,
    omitFromDirectory: false,
  },
  {
    extension: "0009",
    name: "Pete Belliston",
    assignedPrimary: undefined,
    assignedSecondary: undefined,
    omitFromDirectory: false,
  },
  {
    extension: "0010",
    name: "Josh Scott",
    assignedPrimary: undefined,
    assignedSecondary: undefined,
    omitFromDirectory: false,
  },
  {
    extension: "0011",
    name: "Eric Wagstaff",
    assignedPrimary: undefined,
    assignedSecondary: undefined,
    omitFromDirectory: false,
  },
  {
    extension: "0012",
    name: "Devin Lundgreen",
    assignedPrimary: undefined,
    assignedSecondary: undefined,
    omitFromDirectory: false,
  },
  {
    extension: "0013",
    name: "Mathew Morrell",
    assignedPrimary: undefined,
    assignedSecondary: undefined,
    omitFromDirectory: false,
  },
  {
    extension: "0014",
    name: "Jacob Bell",
    assignedPrimary: undefined,
    assignedSecondary: undefined,
    omitFromDirectory: false,
  },
  {
    extension: "0015",
    name: "Joe Cottrell",
    assignedPrimary: undefined,
    assignedSecondary: undefined,
    omitFromDirectory: false,
  },
  {
    extension: "0016",
    name: "Davis Angell",
    assignedPrimary: undefined,
    assignedSecondary: undefined,
    omitFromDirectory: false,
  },
  {
    extension: "0017",
    name: "Jordan Durfey",
    assignedPrimary: undefined,
    assignedSecondary: undefined,
    omitFromDirectory: false,
  },
];

const TABS = [
  { label: "All direct extensions", value: "all" },
  { label: "Assigned as primary", value: "primary" },
];

export function DirectExtensionsTable() {
  const [tab, setTab] = useState("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(PAGE_SIZE_OPTIONS[0]);

  // Filtering by tab
  let filteredData = MOCK_DATA;
  if (tab === "primary") {
    filteredData = MOCK_DATA.filter((row) => !!row.assignedPrimary);
  }

  // Search filter
  const filtered = filteredData.filter(
    (row) =>
      row.extension.toLowerCase().includes(search.toLowerCase()) ||
      row.name.toLowerCase().includes(search.toLowerCase()) ||
      (row.assignedPrimary?.name?.toLowerCase() || "").includes(search.toLowerCase()) ||
      (row.assignedPrimary?.email?.toLowerCase() || "").includes(search.toLowerCase())
  );
  const total = filtered.length;
  const pageCount = Math.ceil(total / rowsPerPage);
  const paged = filtered.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  // Table row/column padding
  const rowPad = "py-4";
  const cellPad = "px-2";

  // --- Filter tabs ---
  const filterTabs = (
    <div className="flex items-center gap-2 pt-2 pb-3">
      {TABS.map((t) => (
        <button
          key={t.value}
          className={`border text-base font-medium rounded-full transition-colors
            ${
              tab === t.value
                ? "border-[#316be8] bg-[#316be8] text-white"
                : "border-gray-300 bg-white text-gray-800 hover:bg-gray-100"
            }
          `}
          onClick={() => setTab(t.value)}
          type="button"
          style={{
            fontWeight: tab === t.value ? 600 : 500,
            fontSize: 15,
            minWidth: 0,
            paddingLeft: 16,
            paddingRight: 16,
            paddingTop: 5,
            paddingBottom: 5,
            borderWidth: 1,
          }}
        >
          {t.label}
        </button>
      ))}
    </div>
  );

  return (
    <div className="flex flex-col h-full min-h-0 w-full">
      {/* Filter tabs */}
      {filterTabs}
      {/* Divider under tabs */}
      <div className="border-b border-gray-200 mb-4" />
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
              }}
            >
              <table className="w-full text-sm" style={{ minWidth: 900 }}>
                <thead>
                  <tr className="border-t border-b border-gray-200">
                    <th className={`${cellPad} ${rowPad} text-left min-w-[100px] font-bold bg-white`}>Extension</th>
                    <th className={`${cellPad} ${rowPad} text-left min-w-[180px] font-bold bg-white`}>Name</th>
                    <th className={`${cellPad} ${rowPad} text-left min-w-[260px] font-bold bg-white`}>Assigned as primary to</th>
                    <th className={`${cellPad} ${rowPad} text-left min-w-[220px] font-bold bg-white`}>Assigned as secondary to</th>
                    <th className={`${cellPad} ${rowPad} text-left min-w-[120px] font-bold bg-white`}>Omit from directory</th>
                  </tr>
                </thead>
                <tbody>
                  {paged.length === 0 && (
                    <tr>
                      <td colSpan={5} className="text-center py-8 text-gray-400">
                        No direct extensions found.
                      </td>
                    </tr>
                  )}
                  {paged.map((row, idx) => (
                    <tr
                      key={row.extension}
                      className="border-b border-gray-100 hover:bg-gray-50 transition"
                      tabIndex={0}
                      style={{ userSelect: "none" }}
                    >
                      <td className={`${cellPad} ${rowPad} text-black`}>{row.extension}</td>
                      <td className={`${cellPad} ${rowPad} text-black`}>{row.name}</td>
                      <td className={`${cellPad} ${rowPad}`}>
                        {row.assignedPrimary ? (
                          <div className="flex items-center gap-2 min-w-0">
                            <Avatar className="w-8 h-8">
                              {row.assignedPrimary.avatar ? (
                                <AvatarImage src={row.assignedPrimary.avatar} alt={row.assignedPrimary.name} />
                              ) : (
                                <AvatarFallback>
                                  {row.assignedPrimary.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")
                                    .slice(0, 2)
                                    .toUpperCase()}
                                </AvatarFallback>
                              )}
                            </Avatar>
                            <div className="flex flex-col min-w-0">
                              <span className="font-medium text-black truncate">{row.assignedPrimary.name}</span>
                              <span className="text-gray-500 text-sm truncate">{row.assignedPrimary.email}</span>
                            </div>
                          </div>
                        ) : (
                          <span className="text-black">-</span>
                        )}
                      </td>
                      <td className={`${cellPad} ${rowPad}`}>
                        {row.assignedSecondary ? (
                          <div className="flex items-center gap-2">
                            <span className="flex -space-x-2">
                              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gray-200 text-gray-500 text-base font-bold border-2 border-white">👥</span>
                            </span>
                            <span className="text-gray-700 text-base">{row.assignedSecondary.count} resources</span>
                          </div>
                        ) : (
                          <span className="text-black">-</span>
                        )}
                      </td>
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
            : `${(page - 1) * rowsPerPage + 1}-${Math.min(page * rowsPerPage, total)} of 314`}
        </div>
        <div className="flex items-center gap-1 pr-2">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full text-black"
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Button>
          <span className="text-sm text-black">{`Page ${page}/13`}</span>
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