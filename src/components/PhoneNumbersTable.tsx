import React, { useState } from "react";
import { Download, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

const PAGE_SIZE_OPTIONS = [25, 50, 100];

type PhoneNumberRow = {
  number: string;
  name: string;
  callerId: string;
  type: string;
  routeTo: string;
};

const MOCK_DATA: PhoneNumberRow[] = [
  {
    number: "+1 450 912 6630",
    name: "+14509126630",
    callerId: "-",
    type: "2-way",
    routeTo: "2004: Tech Support",
  },
  {
    number: "+1 801 341 9935",
    name: "+18013419935",
    callerId: "Honest Don's",
    type: "2-way",
    routeTo: "0409: Moses Test Queue",
  },
  {
    number: "+1 819 201 6236",
    name: "+18192016236",
    callerId: "CCO",
    type: "2-way",
    routeTo: "0369: Call Queue - C2G",
  },
  {
    number: "+1 833 883 9076",
    name: "+18338839076",
    callerId: "-",
    type: "2-way",
    routeTo: "0228: Main office",
  },
  {
    number: "+1 833 883 9078",
    name: "+18338839078",
    callerId: "-",
    type: "2-way",
    routeTo: "0376: Lyle Overbay",
  },
  {
    number: "+1 833 883 9083",
    name: "+18338839083",
    callerId: "-",
    type: "2-way",
    routeTo: "0002: Francesca Gutierrez",
  },
  {
    number: "+1 833 883 9087",
    name: "+18338839087",
    callerId: "-",
    type: "2-way",
    routeTo: "0379: Office Dial Plan",
  },
  {
    number: "+1 833 883 9091",
    name: "+1 833 883 9091",
    callerId: "Honest",
    type: "2-way",
    routeTo: "0403: Rene Salazar",
  },
  {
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

export function PhoneNumbersTable() {
  const [tab, setTab] = useState("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(PAGE_SIZE_OPTIONS[0]);

  // Filtered data (for now, all rows for all tabs)
  const filtered = MOCK_DATA.filter(
    (row) =>
      row.number.toLowerCase().includes(search.toLowerCase()) ||
      row.name.toLowerCase().includes(search.toLowerCase()) ||
      row.callerId.toLowerCase().includes(search.toLowerCase()) ||
      row.routeTo.toLowerCase().includes(search.toLowerCase())
  );
  const total = filtered.length;
  const pageCount = Math.ceil(total / rowsPerPage);
  const paged = filtered.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  return (
    <div className="flex flex-col min-h-0 min-w-0 h-full bg-white">
      {/* Tabs and actions */}
      <div className="flex items-center justify-between mt-2 mb-4">
        <div className="flex gap-2">
          {TABS.map((t) => (
            <button
              key={t.value}
              className={`px-4 py-1.5 rounded-full text-base font-medium transition-colors ${
                tab === t.value
                  ? "bg-[#316be8] text-white"
                  : "bg-gray-100 text-gray-800 hover:bg-gray-200"
              }`}
              onClick={() => setTab(t.value)}
              type="button"
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="border-gray-200 text-black bg-white hover:bg-gray-100 px-3 py-2 text-base"
            type="button"
          >
            Port existing numbers
          </Button>
          <Button
            className="bg-black text-white hover:bg-gray-900 px-3 py-2 text-base"
            type="button"
          >
            + Order new numbers
          </Button>
        </div>
      </div>
      {/* Table card */}
      <div className="flex flex-col flex-1 min-h-0 min-w-0 px-0 pb-0">
        <div className="w-full overflow-hidden bg-white max-w-full min-h-0 flex-1 flex flex-col border border-gray-200 rounded-lg">
          {/* Table header: search and icons */}
          <div className="flex items-center px-6 pt-4 pb-2">
            <div className="relative w-64">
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
            <div className="flex-1" />
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="text-black p-0.5 w-8 h-8 hover:bg-gray-100"
                aria-label="Export"
              >
                <Download className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-black p-0.5 w-8 h-8 hover:bg-gray-100"
                aria-label="Modify table"
              >
                <SlidersHorizontal className="w-5 h-5" />
              </Button>
            </div>
          </div>
          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm" style={{ minWidth: 900 }}>
              <thead>
                <tr className="border-t border-b border-gray-200">
                  <th className="px-6 py-3 text-left font-bold bg-white text-black min-w-[160px]">Number</th>
                  <th className="px-6 py-3 text-left font-bold bg-white text-black min-w-[160px]">Name</th>
                  <th className="px-6 py-3 text-left font-bold bg-white text-black min-w-[180px]">Caller ID name</th>
                  <th className="px-6 py-3 text-left font-bold bg-white text-black min-w-[120px]">Type</th>
                  <th className="px-6 py-3 text-left font-bold bg-white text-black min-w-[220px]">Route to</th>
                </tr>
              </thead>
              <tbody>
                {paged.length === 0 && (
                  <tr>
                    <td colSpan={5} className="text-center py-8 text-gray-400">
                      No phone numbers found.
                    </td>
                  </tr>
                )}
                {paged.map((row, idx) => (
                  <tr
                    key={row.number + idx}
                    className="border-b border-gray-100 hover:bg-gray-50 transition"
                  >
                    <td className="px-6 py-3 text-black">{row.number}</td>
                    <td className="px-6 py-3 text-black">{row.name}</td>
                    <td className="px-6 py-3 text-black">{row.callerId}</td>
                    <td className="px-6 py-3 text-black">{row.type}</td>
                    <td className="px-6 py-3 text-black">{row.routeTo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Pagination */}
          <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 bg-white text-sm">
            <div className="flex items-center gap-2">
              <span className="text-gray-600">Rows per page</span>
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
            <div className="text-gray-600">
              {total === 0
                ? "0"
                : `${(page - 1) * rowsPerPage + 1}-${Math.min(page * rowsPerPage, total)} of ${total}`}
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full text-black"
                disabled={page === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </Button>
              <span className="text-black">{`Page ${page}/${pageCount || 1}`}</span>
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
      </div>
    </div>
  );
}