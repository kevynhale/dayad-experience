import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export type ColumnDef<T> = {
  accessorKey: keyof T | 'actions';
  header: string;
  cell?: (row: T) => React.ReactNode;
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
  return (
    <div className="w-full overflow-x-auto border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            {columns.map(col => (
              <TableHead key={String(col.accessorKey)}>{col.header}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columns.length} className="text-center py-8 text-gray-400">
                No data found.
              </TableCell>
            </TableRow>
          ) : (
            data.map(row => (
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