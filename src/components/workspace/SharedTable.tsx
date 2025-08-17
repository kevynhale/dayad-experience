import React, { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowUp, ArrowDown, SlidersHorizontal, Search, Eye, EyeOff, CheckSquare, Square } from 'lucide-react';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Checkbox } from '@/components/ui/checkbox';

export type ColumnDef<T> = {
  accessorKey: keyof T | 'actions';
  header: string;
  cell?: (row: T) => React.ReactNode;
  enableSorting?: boolean;
  enableHiding?: boolean;
};

type SharedTableProps<T> = {
  data: T[];
  columns: ColumnDef<T>[];
  onRowClick?: (row: T) => void;
};

export function SharedTable<T extends { id: string }>({ data, columns, onRowClick }: SharedTableProps<T>) {
  // --- State ---
  const [sortConfig, setSortConfig] = useState<{ key: keyof T | 'actions'; direction: 'asc' | 'desc' }>({
    key: columns[0].accessorKey,
    direction: 'asc',
  });
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [visibleColumns, setVisibleColumns] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(columns.map(col => [String(col.accessorKey), true]))
  );
  const [columnFilterOpen, setColumnFilterOpen] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);

  // --- Filtering ---
  const filteredData = useMemo(() => {
    if (!search.trim()) return data;
    return data.filter(row =>
      columns.some(col => {
        const value = row[col.accessorKey as keyof T];
        if (typeof value === 'string' || typeof value === 'number') {
          return String(value).toLowerCase().includes(search.toLowerCase());
        }
        return false;
      })
    );
  }, [data, search, columns]);

  // --- Sorting ---
  const sortedData = useMemo(() => {
    if (!sortConfig) return filteredData;
    return [...filteredData].sort((a, b) => {
      const aValue = a[sortConfig.key as keyof T];
      const bValue = b[sortConfig.key as keyof T];
      if (aValue == null && bValue == null) return 0;
      if (aValue == null) return 1;
      if (bValue == null) return -1;
      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
      }
      return sortConfig.direction === 'asc'
        ? String(aValue).localeCompare(String(bValue))
        : String(bValue).localeCompare(String(aValue));
    });
  }, [filteredData, sortConfig]);

  // --- Pagination ---
  const total = sortedData.length;
  const pageCount = Math.ceil(total / rowsPerPage);
  const pagedData = sortedData.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  // --- Selection ---
  const allSelected = pagedData.length > 0 && pagedData.every(row => selected.includes(row.id));
  const someSelected = pagedData.some(row => selected.includes(row.id)) && !allSelected;

  function handleSelectAll() {
    if (allSelected || someSelected) {
      setSelected(selected.filter(id => !pagedData.some(row => row.id === id)));
    } else {
      setSelected([...selected, ...pagedData.filter(row => !selected.includes(row.id)).map(row => row.id)]);
    }
  }
  function toggleSelect(id: string) {
    setSelected(selected.includes(id) ? selected.filter(i => i !== id) : [...selected, id]);
  }

  // --- Column Filtering ---
  function handleToggleColumn(key: string) {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  }

  // --- Sorting Handler ---
  function handleSort(key: keyof T | 'actions') {
    setSortConfig(prev => {
      if (prev.key === key) {
        return { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' };
      }
      return { key, direction: 'asc' };
    });
  }

  // --- Render ---
  return (
    <div className="flex flex-col h-full">
      {/* Top bar: search, column filter, selection info */}
      <div className="flex items-center justify-between mb-2 gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Search..."
              className="pl-10 bg-gray-100 rounded-md border-none w-64"
              value={search}
              onChange={e => { setSearch(e.target.value); setSorry about the earlier error! Here’s how I’ll enhance your reusable table:

- **Sticky header**: The table header will always be visible when scrolling.
- **Default sort**: The first column is sorted ascending by default.
- **Search**: A search input filters visible rows.
- **Column filtering**: A popover lets users show/hide columns.
- **Row selection**: A checkbox column on the left, with select-all in the header.

Here’s the improved file:

<dyad-write path="src/components/workspace/SharedTable.tsx" description="Enhanced SharedTable: sticky header, default sort, search, column filtering, row selection.">
import React, { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowUp, ArrowDown, SlidersHorizontal, Search, Eye, EyeOff } from 'lucide-react';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Checkbox } from '@/components/ui/checkbox';

export type ColumnDef<T> = {
  accessorKey: keyof T | 'actions';
  header: string;
  cell?: (row: T) => React.ReactNode;
  enableSorting?: boolean;
  enableHiding?: boolean;
};

type SharedTableProps<T> = {
  data: T[];
  columns: ColumnDef<T>[];
  onRowClick?: (row: T) => void;
};

export function SharedTable<T extends { id: string }>({ data, columns, onRowClick }: SharedTableProps<T>) {
  // State
  const [sortConfig, setSortConfig] = useState<{ key: keyof T | 'actions'; direction: 'asc' | 'desc' }>({
    key: columns[0].accessorKey,
    direction: 'asc',
  });
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [visibleColumns, setVisibleColumns] = useState<Record<string, boolean>>(
    Object.fromEntries(columns.map(col => [String(col.accessorKey), true]))
  );
  const [columnFilterOpen, setColumnFilterOpen] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);

  // Filtering
  const filteredData = useMemo(() => {
    if (!search.trim()) return data;
    return data.filter(row =>
      columns.some(col => {
        const value = row[col.accessorKey as keyof T];
        if (typeof value === 'string' || typeof value === 'number') {
          return String(value).toLowerCase().includes(search.toLowerCase());
        }
        return false;
      })
    );
  }, [data, search, columns]);

  // Sorting
  const sortedData = useMemo(() => {
    if (!sortConfig) return filteredData;
    return [...filteredData].sort((a, b) => {
      const aValue = a[sortConfig.key as keyof T];
      const bValue = b[sortConfig.key as keyof T];
      if (aValue == null && bValue == null) return 0;
      if (aValue == null) return 1;
      if (bValue == null) return -1;
      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
      }
      return sortConfig.direction === 'asc'
        ? String(aValue).localeCompare(String(bValue))
        : String(bValue).localeCompare(String(aValue));
    });
  }, [filteredData, sortConfig]);

  // Pagination
  const total = sortedData.length;
  const pageCount = Math.ceil(total / rowsPerPage);
  const pagedData = sortedData.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  // Selection
  const allSelected = pagedData.length > 0 && pagedData.every(row => selected.includes(row.id));
  const someSelected = pagedData.some(row => selected.includes(row.id)) && !allSelected;

  function handleSelectAll() {
    if (allSelected || someSelected) {
      setSelected(selected.filter(id => !pagedData.some(row => row.id === id)));
    } else {
      setSelected([...selected, ...pagedData.filter(row => !selected.includes(row.id)).map(row => row.id)]);
    }
  }
  function toggleSelect(id: string) {
    setSelected(selected.includes(id) ? selected.filter(i => i !== id) : [...selected, id]);
  }

  // Column Filtering
  function handleToggleColumn(key: string) {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  }

  // Sorting Handler
  function handleSort(key: keyof T | 'actions') {
    setSortConfig(prev => {
      if (prev.key === key) {
        return { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' };
      }
      return { key, direction: 'asc' };
    });
  }

  // Render
  return (
    <div className="flex flex-col h-full">
      {/* Top bar: search, column filter, selection info */}
      <div className="flex items-center justify-between mb-2 gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Search..."
              className="pl-10 bg-gray-100 rounded-md border-none w-64"
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
            />
          </div>
          <Popover open={columnFilterOpen} onOpenChange={setColumnFilterOpen}>
            <PopoverTrigger asChild>
              <Button variant="outline" size="sm" className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4" />
                Columns
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-56 p-2">
              <div className="font-semibold mb-2">Show columns</div>
              {columns.map(col => (
                <button
                  key={String(col.accessorKey)}
                  className="flex items-center gap-2 w-full py-1 px-2 rounded hover:bg-gray-100"
                  onClick={() => handleToggleColumn(String(col.accessorKey))}
                  disabled={col.accessorKey === columns[0].accessorKey}
                  type="button"
                >
                  <Checkbox
                    checked={visibleColumns[String(col.accessorKey)]}
                    onCheckedChange={() => handleToggleColumn(String(col.accessorKey))}
                    className="mr-2"
                    disabled={col.accessorKey === columns[0].accessorKey}
                  />
                  {visibleColumns[String(col.accessorKey)] ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  <span>{col.header}</span>
                </button>
              ))}
              <div className="text-xs text-gray-400 mt-2">First column cannot be hidden.</div>
            </PopoverContent>
          </Popover>
        </div>
        {selected.length > 0 && (
          <div className="text-sm text-gray-700 font-medium">
            {selected.length} selected
          </div>
        )}
      </div>
      {/* Table */}
      <div className="flex-1 overflow-y-auto border border-gray-200 rounded-lg">
        <Table>
          <TableHeader className="sticky top-0 bg-white z-10">
            <TableRow>
              {/* Selection column */}
              <TableHead className="w-[50px]">
                <Checkbox
                  checked={allSelected}
                  indeterminate={someSelected}
                  onCheckedChange={handleSelectAll}
                  aria-label="Select all"
                />
              </TableHead>
              {columns.map(col =>
                visibleColumns[String(col.accessorKey)] && (
                  <TableHead key={String(col.accessorKey)}>
                    <button
                      className="flex items-center gap-2 p-0 bg-transparent border-0 font-semibold"
                      onClick={() => col.enableSorting !== false && handleSort(col.accessorKey)}
                      disabled={col.enableSorting === false}
                    >
                      {col.header}
                      {col.enableSorting !== false && sortConfig?.key === col.accessorKey && (
                        sortConfig.direction === 'asc' ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />
                      )}
                    </button>
                  </TableHead>
                )
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {pagedData.map(row => (
              <TableRow key={row.id} onClick={() => onRowClick?.(row)} className={onRowClick ? 'cursor-pointer' : ''}>
                {/* Selection checkbox */}
                <TableCell>
                  <Checkbox
                    checked={selected.includes(row.id)}
                    onCheckedChange={() => toggleSelect(row.id)}
                    aria-label={`Select row`}
                    onClick={e => e.stopPropagation()}
                  />
                </TableCell>
                {columns.map(col =>
                  visibleColumns[String(col.accessorKey)] && (
                    <TableCell key={String(col.accessorKey)}>
                      {col.cell ? col.cell(row) : String(row[col.accessorKey as keyof T] ?? '')}
                    </TableCell>
                  )
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      {/* Pagination */}
      <div className="flex items-center justify-between mt-4 text-sm">
        <div>
          Rows per page:
          <select
            value={rowsPerPage}
            onChange={(e) => { setRowsPerPage(Number(e.target.value)); setPage(1); }}
            className="ml-2 border rounded-md px-2 py-1"
          >
            {[10, 25, 50].map(size => <option key={size} value={size}>{size}</option>)}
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