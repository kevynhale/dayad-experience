import React, { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowUp, ArrowDown, SlidersHorizontal, Search, Eye, EyeOff, MoreVertical, List, LayoutGrid, Filter, X, Check } from 'lucide-react';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, SelectLabel } from '@/components/ui/select';
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';

function getUniqueValues<T>(data: T[], key: keyof T): string[] {
  const set = new Set<string>();
  data.forEach(row => {
    const val = row[key];
    if (val !== undefined && val !== null) set.add(String(val));
  });
  return Array.from(set);
}

export type ColumnDef<T> = {
  accessorKey: keyof T | 'actions';
  header: string;
  cell?: (row: T) => React.ReactNode;
  enableSorting?: boolean;
  enableHiding?: boolean;
  type?: 'string' | 'number' | 'enum';
  options?: string[];
};

type SharedTableAction<T> = {
  label: string;
  icon: React.ReactNode;
  onClick: (rows: T[] | T) => void;
  showIf?: (rows: T[] | T) => boolean;
};

type SharedTableProps<T> = {
  data: T[];
  columns: ColumnDef<T>[];
  onRowClick?: (row: T) => void;
  selectActions?: SharedTableAction<T>[];
  rowActions?: SharedTableAction<T>[];
  renderCard?: (row: T) => React.ReactNode;
  filterableColumns?: { key: keyof T; label: string }[];
};

// ... rest of the file remains unchanged ...