import React, { useState, useRef, useLayoutEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SquareCheckbox } from "@/components/SquareCheckbox";
import { ColumnSettingsPanel } from "@/components/ColumnSettingsPanel";
import {
  ArrowUp,
  ArrowDown,
  Info,
  Download,
  Filter,
  SlidersHorizontal,
} from "lucide-react";

type SortDirection = "asc" | "desc";

export type DataTableColumn<T> = {
  key: string;
  label: string;
  locked?: boolean;
  minWidth?: number;
  sortable?: boolean;
  render?: (row: T) => React.ReactNode;
};

export type DataTableProps<T> = {
  data: T[];
  columns: DataTableColumn<T>[];
  defaultVisible?: Record<string, boolean>;
  defaultOrder?: string[];
  pageSizeOptions?: number[];
  actions?: React.ReactNode;
  onSelectionChange?: (selected: T[]) => void;
  searchPlaceholder?: string;
  getRowId: (row: T) => string | number;
  initialSortKey?: string;
  initialSortDirection?: SortDirection;
  title?: React.ReactNode;
};

export function DataTable<T>({
  data,
  columns,
  defaultVisible,
  defaultOrder,
  pageSizeOptions = [25, 50, 100],
  actions,
  onSelectionChange,
  searchPlaceholder = "Search...",
  getRowId,
  initialSortKey,
  initialSortDirection = "asc",
  title,
}: DataTableProps<T>) {
  // State
  const [selected, setSelected] = useState<(string | number)[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(pageSizeOptions[0]);
  const [sortKey, setSortKey] = useState(initialSortKey || columns[0].key);
  const [sortDir, setSortDir] = useState<SortDirection>(initialSortDirection);
  const [panelOpen, setPanelOpen] = useState(false);
  const [visible, setVisible] = useState<Record<string, boolean>>(
    defaultVisible ||
      Object.fromEntries(columns.map((c) => [c.key, true]))
  );
  const [density, setDensity] = useState<"comfortable" | "compact">("comfortable");
  const [columnOrder, setColumnOrder] = useState<string[]>(
    defaultOrder || columns.map((c) => c.key)
  );

  // Filtered and sorted data
  const filtered = data.filter((row) =>
    columns.some(
      (col) =>
        visible[col.key] &&
        String((row as any)[col.key] ?? "")
          .toLowerCase()
          .includes(search.toLowerCase())
    )
  );

  const sorted = [...filtered].sort((a, b) => {
    if (!sortKey) return 0;
    const aVal = (a as any)[sortKey];
    const bVal = (b as any)[sortKey];
    if (aVal === bVal) return 0;
    if (sortDir === "asc") {
      return String(aVal).localeCompare(String(bVal));
    } else {
      return String(bVal).localeCompare(String(aVal));
    }
  });

  const total = sorted.length;
  const pageCount = Math.ceil(total / rowsPerPage);
  const paged = sorted.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  // Selection logic
  const allSelected = paged.length > 0 && paged.every((row) => selected.includes(getRowId(row)));
  const someSelected = paged.some((row) => selected.includes(getRowId(row))) && !allSelected;

  function handleSelectAllCheckbox() {
    if (allSelected || someSelected) {
      setSelected([]);
      onSelectionChange?.([]);
    } else {
      const newSelected = [
        ...selected,
        ...paged.filter((row) => !selected.includes(getRowId(row))).map(getRowId),
      ];
      setSelected(newSelected);
      onSelectionChange?.(data.filter((row) => newSelected.includes(getRowId(row))));
    }
  }

  function toggleSelect(id: string | number) {
    const newSelected = selected.includes(id)
      ? selected.filter((i) => i !== id)
      : [...selected, id];
    setSelected(newSelected);
    onSelectionChange?.(data.filter((row) => newSelected.includes(getRowId(row))));
  }

  function handleRowsPerPage(e: React.ChangeEvent<HTMLSelectElement>) {
    setRowsPerPage(Number(e.target.value));
    setPage(1);
  }

  function handleSort(colKey: string) {
    if (sortKey === colKey) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(colKey);
      setSortDir("asc");
    }
  }

  function handleToggleColumn(key: string) {
    const col = columns.find((c) => c.key === key);
    if (col?.locked) return;
    setVisible((v) => ({ ...v, [key]: !v[key] }));
  }

  function handleResetColumns() {
    setVisible(defaultVisible || Object.fromEntries(columns.map((c) => [c.key, true])));
    setDensity("comfortable");
    setColumnOrder(defaultOrder || columns.map((c) => c.key));
  }

  // Table row/column padding based on density
  const rowPad = density === "compact" ? "py-2" : "py-3";
  const cellPad = density === "compact" ? "px-2" : "px-2";

  // Render
  return (
    <div className="flex flex-row h-full w-full items-stretch relative">
      <div className="flex-1 flex flex-col h-full min-w-0">
        <div className="flex flex-col gap-0 border-b border-gray-200 bg-white px-6">
          <div className="flex items-center justify-between py-4">
            {title}
            {actions}
          </div>
          <div className="mb-2">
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
                    placeholder={searchPlaceholder}
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    type="text"
                    aria-label="Search"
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
              <div className="flex items-center gap-2 flex-shrink-0">
                <div className="h-6 w-px bg-gray-200 mx-2" />
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-blue-600 hover:bg-transparent focus:bg-transparent p-0 m-0"
                  style={{ minWidth: 32, minHeight: 32 }}
                >
                  <Download className="w-6 h-6" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-blue-600 hover:bg-transparent focus:bg-transparent p-0 m-0"
                  style={{ minWidth: 32, minHeight: 32 }}
                >
                  <Filter className="w-6 h-6" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-blue-600 hover:bg-transparent focus:bg-transparent p-0 m-0"
                  style={{ minWidth: 32, minHeight: 32 }}
                  onClick={() => setPanelOpen(true)}
                  aria-label="Modify table"
                >
                  <SlidersHorizontal className="w-6 h-6" />
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto flex-1 bg-white">
          <table className="min-w-full border-separate border-spacing-0">
            <thead>
              <tr className="bg-gray-50">
                <th className="sticky left-0 z-10 bg-gray-50 border-b border-gray-200 px-4 py-2 text-left text-xs font-semibold text-gray-700">
                  <SquareCheckbox
                    checked={allSelected}
                    indeterminate={someSelected}
                    onCheckedChange={handleSelectAllCheckbox}
                    aria-label="Select all"
                  />
                </th>
                {columnOrder.map(
                  (colKey) => {
                    const col = columns.find(c => c.key === colKey);
                    if (!col || !visible[col.key]) return null;
                    return (
                      <th
                        key={col.key}
                        className={`border-b border-gray-200 text-left text-xs font-semibold text-gray-700 ${cellPad} ${rowPad}`}
                        style={col.minWidth ? { minWidth: col.minWidth } : undefined}
                      >
                        {col.sortable ? (
                          <button
                            className="flex items-center gap-1 font-semibold text-xs text-gray-700 hover:underline"
                            onClick={() => handleSort(col.key)}
                          >
                            {col.label}
                            {sortKey === col.key ? (
                              sortDir === "asc" ? (
                                <ArrowUp className="w-3 h-3" />
                              ) : (
                                <ArrowDown className="w-3 h-3" />
                              )
                            ) : null}
                          </button>
                        ) : (
                          col.label
                        )}
                      </th>
                    );
                  }
                )}
                <th className="border-b border-gray-200 px-4 py-2" />
              </tr>
            </thead>
            <tbody>
              {paged.map((row, idx) => (
                <tr
                  key={getRowId(row)}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="sticky left-0 z-10 bg-white border-b border-gray-100 px-4 py-2">
                    <SquareCheckbox
                      checked={selected.includes(getRowId(row))}
                      onCheckedChange={() => toggleSelect(getRowId(row))}
                      aria-label={`Select row`}
                    />
                  </td>
                  {columnOrder.map(
                    (colKey) => {
                      const col = columns.find(c => c.key === colKey);
                      if (!col || !visible[col.key]) return null;
                      return (
                        <td
                          key={col.key}
                          className={`border-b border-gray-100 align-middle ${cellPad} ${rowPad} text-sm`}
                        >
                          {col.render
                            ? col.render(row)
                            : String((row as any)[col.key] ?? "")}
                        </td>
                      );
                    }
                  )}
                  <td className="border-b border-gray-100 px-4 py-2 text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-gray-400 hover:text-blue-600"
                    >
                      <Info className="w-5 h-5" />
                    </Button>
                  </td>
                </tr>
              ))}
              {paged.length === 0 && (
                <tr>
                  <td colSpan={columnOrder.length + 2} className="text-center py-12 text-gray-400">
                    No data found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-3 border-t border-gray-100 bg-white">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">
              Rows per page:
            </span>
            <select
              className="border border-gray-200 rounded px-2 py-1 text-sm"
              value={rowsPerPage}
              onChange={handleRowsPerPage}
            >
              {pageSizeOptions.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
            <span className="text-sm text-gray-600 ml-4">
              {total === 0
                ? "0"
                : `${(page - 1) * rowsPerPage + 1}-${
                    Math.min(page * rowsPerPage, total)
                  }`}{" "}
              of {total}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="text-gray-500"
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              <ArrowUp className="w-4 h-4 rotate-90" />
            </Button>
            <span className="text-sm text-gray-600">
              Page {page} of {pageCount || 1}
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="text-gray-500"
              disabled={page === pageCount || pageCount === 0}
              onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
            >
              <ArrowDown className="w-4 h-4 rotate-90" />
            </Button>
          </div>
        </div>
      </div>
      {/* Only render the panel and reserve space when open */}
      {panelOpen && (
        <ColumnSettingsPanel
          open={panelOpen}
          onOpenChange={setPanelOpen}
          visible={visible as any}
          onToggle={handleToggleColumn}
          onReset={handleResetColumns}
          density={density}
          onDensityChange={setDensity}
          columnOrder={columnOrder as any}
          onColumnOrderChange={setColumnOrder as any}
        />
      )}
    </div>
  );
}