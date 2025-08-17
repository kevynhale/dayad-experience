import React, { useState, useMemo } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { ArrowUp, ArrowDown } from 'lucide-react';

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

export function SharedTable<T extends { id: string }>({
  data,
  columns,
  onRowClick,
}: SharedTableProps<T>) {
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<keyof T | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(1);
  const pageSize = 25;

  // Filtered and sorted data
  const filtered = useMemo(() => {
    let rows = data;
    if (search.trim()) {
      rows = rows.filter(row =>
        columns.some(col => {
          const value = row[col.accessorKey as keyof T];
          return String(value ?? '').toLowerCase().includes(search.toLowerCase());
        })
      );
    }
    if (sortKey) {
      rows = [...rows].sort((a, b) => {
        const aVal = a[sortKey];
        const bVal = b[sortKey];
        if (aVal === bVal) return 0;
        if (sortDir === 'asc') return String(aVal).localeCompare(String(bVal));
        return String(bVal).localeCompare(String(aVal));
      });
    }
    return rows;
  }, [data, search, columns, sortKey, sortDir]);

  const total = filtered.length;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);

  function handleSort(col: ColumnDef<T>) {
    if (!col.enableSorting) return;
    const key = col.accessorKey as keyof T;
    if (sortKey === key) {
      setSortDir(d => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  }

  return (
    <div className="w-full overflow-x-auto border rounded-lg">
      <div className="flex items-center justify-between p-2">
        <Input
          placeholder="Search..."
          value={search}
          onChange={e => { setSearch(e.target.value); setPage(1); }}
          className="w-64"
        />
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">
            {total === 0
              ? "0"
              : `${(page - 1) * pageSize + 1}-${Math.min(page * pageSize, total)} of ${total}`}
          </span>
          <button
            className="px-2 py-1 text-sm"
            disabled={page === 1}
            onClick={() => setPage(p => Math.max(1, p - 1))}
          >
            &lt;
          </button>
          <span className="text-sm">Page {page} of {pageCount}</span>
          <button
            className="px-2 py-1 text-sm"
            disabled={page === pageCount}
            onClick={() => setPage(p => Math.min(pageCount, p + 1))}
          >
            &gt;
          </button>
        </div>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            {columns.map(col => (
              <TableHead
                key={String(col.accessorKey)}
                onClick={() => handleSort(col)}
                className={col.enableSorting ? "cursor-pointer select-none" : ""}
              >
                <span className="flex items-center">
                  {col.header}
                  {col.enableSorting && sortKey === col.accessorKey && (
                    sortDir === 'asc'
                      ? <ArrowUp className="w-4 h-4 ml-1" />
                      : <ArrowDown className="w-4 h-4 ml-1" />
                  )}
                </span>
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {paged.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columns.length} className="text-center py-8 text-gray-400">
                No data found.
              </TableCell>
            </TableRow>
          ) : (
            paged.map(row => (
              <TableRow
                key={row.id}
                className="cursor-pointer"
                onClick={() => onRowClick && onRowClick(row)}
              >
                {columns.map(col => (
                  <TableCell key={String(col.accessorKey)}>
                    {col.cell ? col.cell(row) : String(row[col.accessorKey as keyof T] ?? '')}
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}