import React, { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowUp, ArrowDown, SlidersHorizontal } from 'lucide-react';

export type ColumnDef<T> = {
  accessorKey: keyof T | 'actions';
  header: string;
  cell?: (row: T) => React.ReactNode;
  enableSorting?: boolean;
};

type SharedTableProps<T> = {
  data: T[];
  columns: ColumnDef<T>[];
  onRowClick?: (row: T) => void;
};

export function SharedTable<T extends { id: string }>({ data, columns, onRowClick }: SharedTableProps<T>) {
  const [sortConfig, setSortConfig] = useState<{ key: keyof T | 'actions'; direction: 'asc' | 'desc' } | null>(null);
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const sortedData = useMemo(() => {
    if (!sortConfig) return data;
    return [...data].sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];
      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [data, sortConfig]);

  const total = sortedData.length;
  const pageCount = Math.ceil(total / rowsPerPage);
  const pagedData = sortedData.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  const handleSort = (key: keyof T | 'actions') => {
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      setSortConfig({ key, direction: 'desc' });
    } else {
      setSortConfig({ key, direction: 'asc' });
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto border border-gray-200 rounded-lg">
        <Table>
          <TableHeader className="sticky top-0 bg-white">
            <TableRow>
              {columns.map(col => (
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
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {pagedData.map(row => (
              <TableRow key={row.id} onClick={() => onRowClick?.(row)} className={onRowClick ? 'cursor-pointer' : ''}>
                {columns.map(col => (
                  <TableCell key={String(col.accessorKey)}>
                    {col.cell ? col.cell(row) : String(row[col.accessorKey as keyof T] ?? '')}
                  </TableCell>
                ))}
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