import React, { useState } from "react";
import { Checkbox } from '@/components/ui/checkbox';

// ...other imports and type definitions...

export type ColumnDef<T> = {
  accessorKey: string;
  header: string;
  cell?: (row: T) => React.ReactNode;
};

type SharedTableProps<T> = {
  data: T[];
  columns: ColumnDef<T>[];
  onRowClick?: (row: T) => void;
};

export function SharedTable<T extends { id: string | number }>({
  data,
  columns,
  onRowClick,
}: SharedTableProps<T>) {
  const [selected, setSelected] = useState<(string | number)[]>([]);

  const allSelected = data.length > 0 && data.every(row => selected.includes(row.id));
  const someSelected = data.some(row => selected.includes(row.id)) && !allSelected;

  function handleSelectAll() {
    if (allSelected || someSelected) {
      setSelected([]);
    } else {
      setSelected(data.map(row => row.id));
    }
  }

  function toggleSelect(id: string | number) {
    setSelected(selected.includes(id) ? selected.filter(i => i !== id) : [...selected, id]);
  }

  return (
    <table className="w-full">
      <thead>
        <tr>
          <th>
            <Checkbox
              checked={allSelected}
              indeterminate={someSelected ? true : undefined}
              onCheckedChange={handleSelectAll}
              aria-label="Select all"
            />
          </th>
          {columns.map(col => (
            <th key={col.accessorKey}>{col.header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map(row => (
          <tr
            key={row.id}
            onClick={() => onRowClick && onRowClick(row)}
            className="cursor-pointer"
          >
            <td>
              <Checkbox
                checked={selected.includes(row.id)}
                onCheckedChange={() => toggleSelect(row.id)}
                aria-label={`Select row`}
                onClick={e => e.stopPropagation()}
              />
            </td>
            {columns.map(col => (
              <td key={col.accessorKey}>
                {col.cell ? col.cell(row) : (row as any)[col.accessorKey]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}