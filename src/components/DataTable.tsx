import React from "react";
import { SquareCheckbox } from "@/components/SquareCheckbox";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { ArrowUp, ArrowDown, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export type DataTableColumn<T> = {
  key: string;
  label: string;
  minWidth?: number;
  sortable?: boolean;
  render?: (row: T) => React.ReactNode;
  align?: "left" | "center" | "right";
};

type SortDirection = "asc" | "desc";

type DataTableProps<T> = {
  columns: DataTableColumn<T>[];
  rows: T[];
  rowKey: (row: T) => string | number;
  selected: Array<string | number>;
  onSelect: (ids: Array<string | number>) => void;
  onToggleRow: (id: string | number) => void;
  allSelected: boolean;
  someSelected: boolean;
  onSelectAll: () => void;
  sortKey?: string;
  sortDirection?: SortDirection;
  onSort?: (key: string) => void;
  density?: "comfortable" | "compact";
  emptyMessage?: string;
};

export function DataTable<T>({
  columns,
  rows,
  rowKey,
  selected,
  onSelect,
  onToggleRow,
  allSelected,
  someSelected,
  onSelectAll,
  sortKey,
  sortDirection,
  onSort,
  density = "comfortable",
  emptyMessage = "No data found.",
}: DataTableProps<T>) {
  const rowPad = density === "compact" ? "py-2" : "py-3";
  const cellPad = density === "compact" ? "px-2" : "px-2";

  return (
    <table className="w-full text-sm min-w-0">
      <thead>
        <tr className="border-t border-b border-gray-200">
          <th className={`${cellPad} ${rowPad} text-left min-w-[48px] bg-white`}>
            <SquareCheckbox
              checked={allSelected}
              indeterminate={someSelected}
              onCheckedChange={onSelectAll}
              aria-label="Select all"
              className="w-4 h-4"
              iconClassName="w-3 h-3"
            />
          </th>
          {columns.map((col) => (
            <th
              key={col.key}
              className={[
                cellPad,
                rowPad,
                "text-left font-bold bg-white",
                col.align === "center" ? "text-center" : "",
                col.align === "right" ? "text-right" : "",
              ].join(" ")}
              style={col.minWidth ? { minWidth: col.minWidth } : undefined}
            >
              <div className="flex items-center gap-2">
                <span className="font-bold">{col.label}</span>
                {col.sortable && onSort && (
                  <button
                    type="button"
                    onClick={() => onSort(col.key)}
                    className="p-0 m-0 bg-transparent border-0 focus:outline-none flex items-center"
                    aria-label={`Sort by ${col.label}`}
                    tabIndex={0}
                  >
                    {sortKey === col.key ? (
                      sortDirection === "asc" ? (
                        <ArrowUp className="w-4 h-4 text-gray-500" />
                      ) : (
                        <ArrowDown className="w-4 h-4 text-gray-500" />
                      )
                    ) : (
                      <ArrowUp className="w-4 h-4 text-gray-300" />
                    )}
                  </button>
                )}
                {col.key === "status" && <Info className="w-4 h-4 text-gray-900" />}
              </div>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.length === 0 ? (
          <tr>
            <td colSpan={columns.length + 1} className="text-center py-8 text-gray-400">
              {emptyMessage}
            </td>
          </tr>
        ) : (
          rows.map((row) => (
            <tr key={rowKey(row)} className="border-b border-gray-100 hover:bg-gray-50">
              <td className={`${cellPad} ${rowPad}`}>
                <SquareCheckbox
                  checked={selected.includes(rowKey(row))}
                  onCheckedChange={() => onToggleRow(rowKey(row))}
                  aria-label={`Select row`}
                  className="w-4 h-4"
                  iconClassName="w-3 h-3"
                />
              </td>
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={[
                    cellPad,
                    rowPad,
                    col.align === "center" ? "text-center" : "",
                    col.align === "right" ? "text-right" : "",
                  ].join(" ")}
                  style={col.minWidth ? { minWidth: col.minWidth } : undefined}
                >
                  {col.render ? col.render(row) : (row as any)[col.key]}
                </td>
              ))}
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}