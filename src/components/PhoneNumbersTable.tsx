import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Download,
  SlidersHorizontal,
  Plus,
  Minus,
  Users as UsersIcon,
  Trash2,
  MoreVertical,
  Filter,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const PAGE_SIZE_OPTIONS = [25, 50, 100];

type PhoneNumberRow = {
  id: number;
  number: string;
  name: string;
  callerId: string;
  type: string;
  routeTo?: string; // optional: undefined means unassigned
};

const MOCK_DATA: PhoneNumberRow[] = [
  {
    id: 1,
    number: "+1 450 912 6630",
    name: "+14509126630",
    callerId: "-",
    type: "2-way",
    routeTo: "2004: Tech Support",
  },
  {
    id: 2,
    number: "+1 801 341 9935",
    name: "+18013419935",
    callerId: "Honest Don's",
    type: "2-way",
    routeTo: "0409: Moses Test Queue",
  },
  {
    id: 3,
    number: "+1 819 201 6236",
    name: "+18192016236",
    callerId: "CCO",
    type: "2-way",
    routeTo: "0369: Call Queue - C2G",
  },
  {
    id: 4,
    number: "+1 833 883 9076",
    name: "+18338839076",
    callerId: "-",
    type: "2-way",
    routeTo: "0228: Main office",
  },
  {
    id: 5,
    number: "+1 833 883 9078",
    name: "+18338839078",
    callerId: "-",
    type: "2-way",
    routeTo: "0376: Lyle Overbay",
  },
  {
    id: 6,
    number: "+1 833 883 9083",
    name: "+18338839083",
    callerId: "-",
    type: "2-way",
    routeTo: "0002: Francesca Gutierrez",
  },
  {
    id: 7,
    number: "+1 833 883 9087",
    name: "+18338839087",
    callerId: "-",
    type: "2-way",
    routeTo: "0379: Office Dial Plan",
  },
  {
    id: 8,
    number: "+1 833 883 9091",
    name: "+1 833 883 9091",
    callerId: "Honest",
    type: "2-way",
    // routeTo intentionally omitted to show "Configure"
  },
  {
    id: 9,
    number: "+1 910 216 9496",
    name: "+19102169496",
    callerId: "Rene B",
    type: "2-way",
    routeTo: "0328: Rene Bezerra",
  },
];

const TABS = [
  { label: "All", value: "all" },
  { label: "Assigned", value: "assigned" },
  { label: "Unassigned", value: "unassigned" },
];

const DEFAULT_VISIBLE = {
  number: true,
  name: true,
  callerId: true,
  type: true,
  routeTo: true,
};
const DEFAULT_ORDER = ["number", "name", "callerId", "type", "routeTo"] as const;

export function PhoneNumbersTable() {
  const [tab, setTab] = useState("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(PAGE_SIZE_OPTIONS[0]);
  const [selected, setSelected] = useState<number[]>([]);
  const [visible, setVisible] = useState<Record<string, boolean>>(DEFAULT_VISIBLE);
  const [columnOrder, setColumnOrder] = useState<string[]>([...DEFAULT_ORDER]);
  const [filterBarOpen, setFilterBarOpen] = useState(false);
  const [filterPopoverOpen, setFilterPopoverOpen] = useState(false);

  const navigate = useNavigate();

  // Filtering by tab
  let filteredData = MOCK_DATA;
  if (tab === "assigned") {
    filteredData = MOCK_DATA.filter((row) => !!row.routeTo);
  } else if (tab === "unassigned") {
    filteredData = MOCK_DATA.filter((row) => !row.routeTo);
  }

  // Search filter
  const filtered = filteredData.filter(
    (row) =>
      row.number.toLowerCase().includes(search.toLowerCase()) ||
      row.name.toLowerCase().includes(search.toLowerCase()) ||
      row.callerId.toLowerCase().includes(search.toLowerCase()) ||
      (row.routeTo || "").toLowerCase().includes(search.toLowerCase())
  );
  const total = filtered.length;
  const pageCount = Math.ceil(total / rowsPerPage);
  const paged = filtered.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  // Selection logic
  const allSelected = paged.length > 0 && paged.every((row) => selected.includes(row.id));
  const someSelected = paged.some((row) => selected.includes(row.id)) && !allSelected;

  function handleSelectAllCheckbox() {
    if (allSelected || someSelected) {
      setSelected([]);
    } else {
      setSelected([...selected, ...paged.filter((row) => !selected.includes(row.id)).map((row) => row.id)]);
    }
  }
  function toggleSelect(id: number) {
    setSelected(selected.includes(id) ? selected.filter((i) => i !== id) : [...selected, id]);
  }

  // Table row/column padding
  const rowPad = "py-4";
  const cellPad = "px-2";

  // --- Selection bar (when rows are selected) ---
  const selectionBar = (
    <div className="flex items-center w-full min-h-[40px]">
      <div className="flex items-center gap-2 flex-shrink-0">
        <div className="relative w-56 ml-0">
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
          />
        </div>
        <span className="text-base text-black font-medium ml-2">{selected.length} selected</span>
        <div className="h-6 w-px bg-gray-200 mx-2" />
        <button
          className="text-base font-semibold text-black hover:underline"
          onClick={() => setSelected(filtered.map(row => row.id))}
          tabIndex={0}
          type="button"
        >
          Select all {total}
        </button>
        <button
          className="ml-2 text-base font-normal text-black hover:underline"
          onClick={() => setSelected([])}
          tabIndex={0}
          type="button"
        >
          Clear
        </button>
      </div>
      <div className="flex-1" />
      <div className="flex items-center gap-2 flex-shrink-0">
        <Button variant="ghost" size="icon" className="text-blue-700 p-0.5 w-8 h-8 hover:bg-blue-50" tabIndex={0}>
          <UsersIcon className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="icon" className="text-blue-700 p-0.5 w-8 h-8 hover:bg-blue-50" tabIndex={0}>
          <Download className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="icon" className="text-blue-700 p-0.5 w-8 h-8 hover:bg-blue-50" tabIndex={0}>
          <Trash2 className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="icon" className="text-blue-700 p-0.5 w-8 h-8 hover:bg-blue-50" tabIndex={0}>
          <MoreVertical className="w-5 h-5" />
        </Button>
        <div className="h-6 w-px bg-gray-200 mx-2" />
        <Button
          variant="ghost"
          size="icon"
          className={`p-0.5 w-8 h-8 ${filterBarOpen ? "bg-blue-50 text-blue-700" : "text-blue-700 hover:bg-transparent focus:bg-transparent"}`}
          aria-label="Filter"
          onClick={() => setFilterBarOpen((v) => !v)}
        >
          <Filter className={`w-5 h-5 ${filterBarOpen ? "text-blue-700" : ""}`} />
        </Button>
      </div>
    </div>
  );

  // --- Default bar (when no selection) ---
  const defaultBar = (
    <div className="flex items-center w-full min-h-[40px]">
      <div className="flex items-center gap-4 flex-shrink-0">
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
        <button
          className="text-black font-medium px-2 py-1 rounded hover:bg-gray-100 transition"
          onClick={handleSelectAllCheckbox}
        >
          Select all {total}
        </button>
      </div>
      <div className="flex-1" />
      <div className="flex items-center gap-0">
        <div className="h-6 w-px bg-gray-200 mr-2" />
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="text-blue-700 p-0.5 w-8 h-8 hover:bg-transparent focus:bg-transparent"
            aria-label="Export"
          >
            <Download className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-blue-700 p-0.5 w-8 h-8 hover:bg-transparent focus:bg-transparent"
            aria-label="Modify table"
          >
            <SlidersHorizontal className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );

  // Filter bar (optional, as in Users page)
  const filterBar = (
    <div className="pt-2">
      <div className="border-t border-gray-200" />
    </div>
  );

  // Animated filter bar
  const animatedFilterBar = (
    <div className={`overflow-hidden transition-all duration-300 ease-in-out`}
      style={{
        maxHeight: filterBarOpen ? 52 : 0,
        opacity: filterBarOpen ? 1 : 0,
      }}
    >
      <div className="flex items-center px-0 pt-3 pb-1">
        {filterPopoverOpen ? (
          <Button
            variant="ghost"
            size="icon"
            className="w-8 h-8 flex items-center justify-center rounded bg-black"
            aria-label="Remove filter"
            type="button"
            tabIndex={0}
            onClick={() => setFilterPopoverOpen(false)}
          >
            <Minus className="w-6 h-6 text-white" />
          </Button>
        ) : (
          <Button
            variant="default"
            className="bg-black text-white hover:bg-gray-900 rounded px-4 py-2 text-base font-medium flex items-center gap-2"
            size="sm"
            onClick={() => setFilterPopoverOpen(true)}
          >
            <Plus className="w-5 h-5 mr-1" />
            Add filter
          </Button>
        )}
      </div>
    </div>
  );

  // --- Filter bubbles (tabs) with border and less padding ---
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
      {/* Filter bubbles */}
      {filterTabs}
      {/* Divider under tabs */}
      <div className="border-b border-gray-200 mb-4" />
      {/* Table area */}
      <div className="flex-1 min-h-0 flex flex-col">
        <div className="flex flex-col min-h-0 min-w-0 h-full transition-all duration-300 ease-in-out">
          {/* Search/selection bar */}
          <div className="flex flex-col gap-0 pb-2 bg-transparent z-10" style={{ maxWidth: "100vw" }}>
            {selected.length > 0 ? selectionBar : defaultBar}
            {/* (No extra divider here) */}
            {filterBarOpen && filterBar}
            {animatedFilterBar}
          </div>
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
                    {columnOrder.map((colKey) => {
                      if (!visible[colKey]) return null;
                      if (colKey === "number") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[160px] font-bold bg-white`}>
                            <div className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={allSelected}
                                ref={el => {
                                  if (el) el.indeterminate = someSelected;
                                }}
                                onChange={handleSelectAllCheckbox}
                                aria-label="Select all"
                                className="w-4 h-4 accent-blue-600"
                              />
                              <span className="font-bold">Number</span>
                            </div>
                          </th>
                        );
                      }
                      if (colKey === "name") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[160px] font-bold bg-white`}>Name</th>
                        );
                      }
                      if (colKey === "callerId") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[180px] font-bold bg-white`}>Caller ID name</th>
                        );
                      }
                      if (colKey === "type") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[120px] font-bold bg-white`}>Type</th>
                        );
                      }
                      if (colKey === "routeTo") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[220px] font-bold bg-white`}>Route to</th>
                        );
                      }
                      return null;
                    })}
                  </tr>
                </thead>
                <tbody>
                  {paged.length === 0 && (
                    <tr>
                      <td colSpan={columnOrder.length} className="text-center py-8 text-gray-400">
                        No phone numbers found.
                      </td>
                    </tr>
                  )}
                  {paged.map((row) => (
                    <tr
                      key={row.id}
                      className="border-b border-gray-100 hover:bg-gray-50 transition cursor-pointer"
                      onClick={() => navigate(`/phone-system/phone-numbers/${row.id}`)}
                      tabIndex={0}
                      style={{ userSelect: "none" }}
                    >
                      {columnOrder.map((colKey) => {
                        if (!visible[colKey]) return null;
                        if (colKey === "number") {
                          return (
                            <td key={colKey} className={`${cellPad} ${rowPad}`}>
                              <div className="flex items-center gap-2">
                                <input
                                  type="checkbox"
                                  checked={selected.includes(row.id)}
                                  onClick={e => e.stopPropagation()}
                                  onChange={() => toggleSelect(row.id)}
                                  aria-label={`Select ${row.number}`}
                                  className="w-4 h-4 accent-blue-600"
                                />
                                <span className="font-medium text-black">{row.number}</span>
                              </div>
                            </td>
                          );
                        }
                        if (colKey === "name") {
                          return <td key={colKey} className={`${cellPad} ${rowPad} text-black`}>{row.name}</td>;
                        }
                        if (colKey === "callerId") {
                          return <td key={colKey} className={`${cellPad} ${rowPad} text-black`}>{row.callerId}</td>;
                        }
                        if (colKey === "type") {
                          return <td key={colKey} className={`${cellPad} ${rowPad} text-black`}>{row.type}</td>;
                        }
                        if (colKey === "routeTo") {
                          return (
                            <td key={colKey} className={`${cellPad} ${rowPad}`}>
                              {row.routeTo ? (
                                <span className="text-black">{row.routeTo}</span>
                              ) : (
                                <span className="text-[#316be8] font-medium cursor-pointer hover:underline">Configure</span>
                              )}
                            </td>
                          );
                        }
                        return null;
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      {/* Sticky pagination at the bottom of the viewport */}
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
            : `${(page - 1) * rowsPerPage + 1}-${Math.min(pageCount, total)} of ${total}`}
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
          <span className="text-sm text-black">{`Page ${page}/${pageCount || 1}`}</span>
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