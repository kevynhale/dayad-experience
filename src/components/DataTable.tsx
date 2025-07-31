import React, { useState, useRef, useLayoutEffect } from "react";
import { Button } from "@/components/ui/button";
import { ColumnSettingsPanel } from "@/components/ColumnSettingsPanel";
import { SquareCheckbox } from "@/components/SquareCheckbox";

type ColumnDef<T> = {
  key: keyof T & string;
  label: string;
  locked?: boolean;
  minWidth?: number | string;
  render?: (row: T) => React.ReactNode;
};

type DataTableProps<T extends { id: number | string }> = {
  columns: ColumnDef<T>[];
  data: T[];
  title?: string;
  actions?: React.ReactNode;
  pageSizeOptions?: number[];
  defaultDensity?: "comfortable" | "compact";
};

export function DataTable<T extends { id: number | string }>({
  columns,
  data,
  title = "Table",
  actions,
  pageSizeOptions = [25, 50, 100],
  defaultDensity = "comfortable",
}: DataTableProps<T>) {
  // Column keys
  const columnKeys = columns.map((c) => c.key);

  // Default visible/locked/order
  const DEFAULT_VISIBLE = Object.fromEntries(
    columns.map((c) => [c.key, true])
  ) as Record<string, boolean>;
  const DEFAULT_ORDER = columnKeys;

  // State
  const [selected, setSelected] = useState<(number | string)[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(pageSizeOptions[0]);
  const [panelOpen, setPanelOpen] = useState(false);
  const [visible, setVisible] = useState<Record<string, boolean>>(DEFAULT_VISIBLE);
  const [density, setDensity] = useState<"comfortable" | "compact">(defaultDensity);
  const [columnOrder, setColumnOrder] = useState<string[]>(DEFAULT_ORDER);

  // Filtering (simple: search all string fields)
  const filtered = data.filter((row) =>
    columns.some(
      (col) =>
        typeof row[col.key] === "string" &&
        (row[col.key] as string).toLowerCase().includes(search.toLowerCase())
    )
  );

  // Paging
  const total = filtered.length;
  const pageCount = Math.ceil(total / rowsPerPage);
  const paged = filtered.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  // Selection
  const allSelected = paged.length > 0 && paged.every((row) => selected.includes(row.id));
  const someSelected = paged.some((row) => selected.includes(row.id)) && !allSelected;

  function handleSelectAllCheckbox() {
    if (allSelected || someSelected) {
      setSelected([]);
    } else {
      setSelected([
        ...selected,
        ...paged.filter((row) => !selected.includes(row.id)).map((row) => row.id),
      ]);
    }
  }

  function toggleSelect(id: number | string) {
    setSelected(selected.includes(id) ? selected.filter((i) => i !== id) : [...selected, id]);
  }

  function handleRowsPerPage(e: React.ChangeEvent<HTMLSelectElement>) {
    setRowsPerPage(Number(e.target.value));
    setPage(1);
  }

  function handleResetColumns() {
    setVisible(DEFAULT_VISIBLE);
    setDensity(defaultDensity);
    setColumnOrder(DEFAULT_ORDER);
  }

  // Table row/column padding based on density
  const rowPad = density === "compact" ? "py-2" : "py-3";
  const cellPad = density === "compact" ? "px-2" : "px-2";

  // The columns to render, in the current order
  const orderedColumns = columnOrder
    .map((key) => columns.find((c) => c.key === key))
    .filter(Boolean) as ColumnDef<T>[];

  // Panel width
  const PANEL_WIDTH = 340;

  return (
    <div className="flex flex-row h-full w-full items-stretch relative min-w-0">
      <div className="relative flex-1 min-w-0 h-full">
        <div
          className="flex flex-col min-h-0 min-w-0 h-full transition-all duration-300 ease-in-out"
          style={{
            marginRight: panelOpen ? PANEL_WIDTH : 0,
          }}
        >
          <div className="flex flex-col gap-0 px-6 pt-8 pb-2 bg-transparent z-10" style={{ maxWidth: "100vw" }}>
            <div className="flex items-center justify-between mb-4 gap-4 flex-wrap max-w-full">
              <h1 className="text-3xl font-bold">{title}</h1>
              {actions}
            </div>
            <div className="mb-2 max-w-full">
              <div className="flex items-center w-full min-h-[40px]">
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
                <div className="flex-1" />
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-blue-700 hover:bg-blue-50"
                  onClick={() => setPanelOpen(true)}
                  aria-label="Modify table"
                >
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
                    <path d="M4 21v-4M4 17V7a3 3 0 013-3h10a3 3 0 013 3v10a3 3 0 01-3 3H4zm0 0h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Button>
              </div>
            </div>
          </div>
          <div className="flex flex-col flex-1 min-h-0 px-6 pb-6 min-w-0">
            <div
              className="flex-1 min-h-0 bg-white rounded overflow-x-auto w-full max-w-full min-w-0"
              style={{
                transition: "max-width 0.3s cubic-bezier(.4,1,.4,1)",
              }}
            >
              <table className="w-full text-sm" style={{ minWidth: 900 }}>
                <thead>
                  <tr className="border-t border-b border-gray-200">
                    {orderedColumns.map((col) => {
                      if (!visible[col.key]) return null;
                      return (
                        <th
                          key={col.key}
                          className={`${cellPad} ${rowPad} text-left font-bold bg-white`}
                          style={{ minWidth: col.minWidth || 120 }}
                        >
                          <div className="flex items-center gap-2">
                            {col.locked ? null : (
                              <SquareCheckbox
                                checked={allSelected}
                                indeterminate={someSelected}
                                onCheckedChange={handleSelectAllCheckbox}
                                aria-label="Select all"
                                className="w-4 h-4"
                                iconClassName="w-3 h-3"
                              />
                            )}
                            <span className="font-bold">{col.label}</span>
                          </div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody>
                  {paged.map((row) => (
                    <tr key={row.id} className="border-b border-gray-100 hover:bg-gray-50">
                      {orderedColumns.map((col) => {
                        if (!visible[col.key]) return null;
                        return (
                          <td key={col.key} className={`${cellPad} ${rowPad}`}>
                            {col.render ? col.render(row) : String(row[col.key] ?? "-")}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                  {paged.length === 0 && (
                    <tr>
                      <td colSpan={orderedColumns.length} className="text-center py-8 text-gray-400">
                        No data found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            {/* Sticky Pagination */}
            <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-10 flex items-center justify-between mt-2 flex-wrap gap-2 px-0 py-3">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Rows per page</span>
                <select
                  className="border border-gray-300 rounded px-2 py-1 text-sm"
                  value={rowsPerPage}
                  onChange={handleRowsPerPage}
                >
                  {pageSizeOptions.map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </div>
              <div className="text-sm text-gray-600">
                {total === 0
                  ? "0"
                  : `${(page - 1) * rowsPerPage + 1}-${Math.min(page * rowsPerPage, total)} of ${total}`}
              </div>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full"
                  disabled={page === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </Button>
                <span className="text-sm">{`Page ${page}/${pageCount || 1}`}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full"
                  disabled={page === pageCount || pageCount === 0}
                  onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
                >
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </Button>
              </div>
            </div>
          </div>
        </div>
        {/* Always render the panel, but slide it in/out */}
        <div
          className="absolute top-0 right-0 h-full transition-transform duration-300 ease-in-out"
          style={{
            width: PANEL_WIDTH,
            zIndex: 10,
            transform: panelOpen ? "translateX(0)" : `translateX(${PANEL_WIDTH}px)`,
            pointerEvents: panelOpen ? "auto" : "none",
          }}
        >
          <ColumnSettingsPanel
            open={panelOpen}
            onOpenChange={setPanelOpen}
            visible={visible as any}
            onToggle={(key) => setVisible((v) => ({ ...v, [key]: !v[key] }))}
            onReset={handleResetColumns}
            density={density}
            onDensityChange={setDensity}
            columnOrder={columnOrder as any}
            onColumnOrderChange={setColumnOrder}
          />
        </div>
      </div>
    </div>
  );
}