import React, { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowUp, ArrowDown, SlidersHorizontal, Search, MoreVertical, List, LayoutGrid, Filter, X, Calendar, LayoutDashboard } from 'lucide-react';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Checkbox } from '@/components/ui/checkbox';
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';

function getUniqueValues<T>( T[], key: keyof T): string[] {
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
  type?: 'string' | 'number' | 'enum' | 'date' | 'status';
  options?: string[];
};

type SharedTableAction<T> = {
  label: string;
  icon: React.ReactNode;
  onClick: (rows: T[] | T) => void;
  showIf?: (rows: T[] | T) => boolean;
};

type SharedTableProps<T> = {
   T[];
  columns: ColumnDef<T>[];
  onRowClick?: (row: T) => void;
  selectActions?: SharedTableAction<T>[];
  rowActions?: SharedTableAction<T>[];
  renderCard?: (row: T) => React.ReactNode;
  filterableColumns?: { key: keyof T; label: string; type?: string; options?: string[] }[];
  loading?: boolean;
  total?: number;
  page?: number;
  pageSize?: number;
  onPageChange?: (page: number) => void;
  onPageSizeChange?: (pageSize: number) => void;
  onSortChange?: (sortBy: string, sortDir: string) => void;
  onSearch?: (search: string) => void;
  onFilterChange?: (filter: any) => void;
  onSelectionChange?: (selected: T[]) => void;
};

function SkeletonRow({ columns }: { columns: number }) {
  return (
    <TableRow>
      {Array.from({ length: columns }).map((_, i) => (
        <TableCell key={i}>
          <div className="h-5 w-full rounded bg-gray-200 animate-pulse" />
        </TableCell>
      ))}
    </TableRow>
  );
}

function DropdownSearch({ options, value, onChange, placeholder }: { options: string[], value: string, onChange: (v: string) => void, placeholder?: string }) {
  const [search, setSearch] = useState('');
  const filtered = options.filter(opt => opt.toLowerCase().includes(search.toLowerCase()));
  return (
    <div className="relative">
      <Input
        placeholder={placeholder || "Search..."}
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="pl-3 pr-8 mb-1"
      />
      <div className="absolute z-10 bg-white border rounded shadow w-full max-h-40 overflow-y-auto">
        {filtered.map(opt => (
          <button
            key={opt}
            className={`block w-full text-left px-3 py-1 hover:bg-gray-100 ${value === opt ? 'bg-blue-100' : ''}`}
            onClick={() => { onChange(opt); setSearch(''); }}
            type="button"
          >
            {opt}
          </button>
        ))}
        {filtered.length === 0 && <div className="px-3 py-2 text-gray-400">No results</div>}
      </div>
    </div>
  );
}

function DateFilter({ value, onChange, type, onTypeChange }: { value: string, onChange: (v: string) => void, type: string, onTypeChange: (t: string) => void }) {
  return (
    <div className="flex items-center gap-2">
      <select
        className="border border-gray-300 rounded px-2 py-2 text-sm bg-white text-gray-900"
        value={type}
        onChange={e => onTypeChange(e.target.value)}
      >
        <option value="on">On</option>
        <option value="before">Before</option>
        <option value="after">After</option>
      </select>
      <div className="relative">
        <Input
          type="date"
          value={value}
          onChange={e => onChange(e.target.value)}
          className="pl-8"
        />
        <Calendar className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
      </div>
    </div>
  );
}

export function SharedTable<T extends { id: string }>({
  data,
  columns,
  onRowClick,
  selectActions = [],
  rowActions = [],
  renderCard,
  filterableColumns = [],
  loading = false,
  total,
  page = 1,
  pageSize = 10,
  onPageChange,
  onPageSizeChange,
  onSortChange,
  onSearch,
  onFilterChange,
  onSelectionChange,
}: SharedTableProps<T>) {
  const [view, setView] = useState<'list' | 'card'>(renderCard ? 'card' : 'list');
  const [sortConfig, setSortConfig] = useState<{ key: keyof T | 'actions'; direction: 'asc' | 'desc' }>({
    key: columns[0].accessorKey,
    direction: 'asc',
  });
  const [search, setSearch] = useState('');
  const [internalPage, setInternalPage] = useState(page);
  const [internalPageSize, setInternalPageSize] = useState(pageSize);
  const [visibleColumns, setVisibleColumns] = useState<Record<string, boolean>>(
    Object.fromEntries(columns.map(col => [String(col.accessorKey), true]))
  );
  const [columnFilterOpen, setColumnFilterOpen] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [hoveredRowId, setHoveredRowId] = useState<string | null>(null);
  const [rowMenuOpen, setRowMenuOpen] = useState<string | null>(null);
  const [filterPanelOpen, setFilterPanelOpen] = useState(false);
  const [filters, setFilters] = useState<Record<string, any>>({});

  const filteredData = useMemo(() => {
    let filtered = data;
    if (search.trim()) {
      filtered = filtered.filter(row =>
        columns.some(col => {
          const value = row[col.accessorKey as keyof T];
          return String(value).toLowerCase().includes(search.toLowerCase());
        })
      );
    }
    if (Object.keys(filters).length > 0) {
      filtered = filtered.filter(row => {
        return Object.entries(filters).every(([key, value]) => {
          if (!value || value.length === 0) return true;
          const rowValue = String(row[key as keyof T]);
          return value.includes(rowValue);
        });
      });
    }
    return filtered;
  }, [data, search, columns, filters]);

  const sortedData = useMemo(() => {
    if (!sortConfig.key) return filteredData;
    return [...filteredData].sort((a, b) => {
      const aValue = a[sortConfig.key as keyof T];
      const bValue = b[sortConfig.key as keyof T];
      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortConfig]);

  const totalRows = total ?? sortedData.length;
  const pageCount = Math.ceil(totalRows / internalPageSize);
  const pagedData = sortedData.slice((internalPage - 1) * internalPageSize, internalPage * internalPageSize);

  const allSelected = pagedData.length > 0 && pagedData.every(row => selected.includes(row.id));
  const someSelected = pagedData.some(row => selected.includes(row.id)) && !allSelected;

  function handleSelectAll() {
    if (allSelected) {
      setSelected(prev => prev.filter(id => !pagedData.some(row => row.id === id)));
    } else {
      setSelected(prev => [...new Set([...prev, ...pagedData.map(row => row.id)])]);
    }
  }

  function toggleSelect(id: string) {
    setSelected(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  }

  const selectedRows = useMemo(() => data.filter(row => selected.includes(row.id)), [data, selected]);

  useEffect(() => {
    if (onSelectionChange) {
      onSelectionChange(selectedRows);
    }
  }, [selected, selectedRows, onSelectionChange]);

  const topBar = (
    <div className="flex items-center w-full min-h-[40px]">
      <div className="flex items-center gap-2 flex-shrink-0">
        <div className="relative w-56 ml-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            className="w-full pl-10 pr-3 py-2 rounded bg-gray-100 text-gray-700 placeholder-gray-500 focus:outline-none focus:bg-gray-100 border-0 shadow-none"
            placeholder="Search..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        {selected.length > 0 && (
          <>
            <span className="text-base text-black font-medium ml-2">{selected.length} selected</span>
            <div className="h-6 w-px bg-gray-200 mx-2" />
            <Button variant="ghost" onClick={() => setSelected([])}>Clear</Button>
          </>
        )}
      </div>
      <div className="flex-1" />
      <div className="flex items-center gap-2 flex-shrink-0">
        <TooltipProvider>
          {selected.length > 0 && selectActions.map(action => (
            (!action.showIf || action.showIf(selectedRows)) && (
              <Tooltip key={action.label}>
                <TooltipTrigger asChild>
                  <Button size="icon" variant="ghost" className="w-8 h-8" onClick={() => action.onClick(selectedRows)}>
                    {action.icon}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>{action.label}</TooltipContent>
              </Tooltip>
            )
          ))}
          {selected.length > 0 && <div className="h-6 w-px bg-gray-200 mx-2" />}
          {renderCard && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="w-8 h-8" onClick={() => setView(v => v === 'list' ? 'card' : 'list')}>
                  {view === 'list' ? <LayoutGrid className="w-5 h-5" /> : <List className="w-5 h-5" />}
                </Button>
              </TooltipTrigger>
              <TooltipContent>{view === 'list' ? 'Card view' : 'List view'}</TooltipContent>
            </Tooltip>
          )}
          {filterableColumns.length > 0 && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant={filterPanelOpen ? "secondary" : "ghost"} size="icon" className="w-8 h-8" onClick={() => setFilterPanelOpen(v => !v)}>
                  <Filter className="w-5 h-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Filter</TooltipContent>
            </Tooltip>
          )}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="w-8 h-8" onClick={() => setColumnFilterOpen(true)}>
                <SlidersHorizontal className="w-5 h-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Table settings</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-full">
      <div className="mb-4">{topBar}</div>
      <div className={`overflow-hidden transition-all duration-300 ${filterPanelOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
        {/* Filter Panel Content Here */}
      </div>
      <div className="flex-1 overflow-y-auto">
        {view === 'list' ? (
          <div className="w-full overflow-x-auto border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead><Checkbox checked={allSelected} onCheckedChange={handleSelectAll} /></TableHead>
                  {columns.map(col => visibleColumns[String(col.accessorKey)] && (
                    <TableHead key={String(col.accessorKey)} onClick={() => handleSort(col.accessorKey)} className="cursor-pointer">
                      {col.header}
                      {sortConfig.key === col.accessorKey && (sortConfig.direction === 'asc' ? ' ▲' : ' ▼')}
                    </TableHead>
                  ))}
                  {rowActions.length > 0 && <TableHead>Actions</TableHead>}
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} columns={columns.length + 2} />) :
                  pagedData.map(row => (
                    <TableRow key={row.id} onClick={() => onRowClick && onRowClick(row)}>
                      <TableCell><Checkbox checked={selected.includes(row.id)} onCheckedChange={() => toggleSelect(row.id)} onClick={e => e.stopPropagation()} /></TableCell>
                      {columns.map(col => visibleColumns[String(col.accessorKey)] && (
                        <TableCell key={String(col.accessorKey)}>
                          {col.cell ? col.cell(row) : String(row[col.accessorKey as keyof T] ?? '')}
                        </TableCell>
                      ))}
                      {rowActions.length > 0 && <TableCell>...</TableCell>}
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {pagedData.map(row => (
              <div key={row.id} className="border rounded-lg p-4 bg-white hover:shadow cursor-pointer" onClick={() => onRowClick && onRowClick(row)}>
                {renderCard ? renderCard(row) : <pre>{JSON.stringify(row, null, 2)}</pre>}
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="flex items-center justify-between mt-4 text-sm">
        <div>Rows per page: <select value={internalPageSize} onChange={e => setInternalPageSize(Number(e.target.value))} className="ml-2 border rounded-md px-2 py-1"><option value={10}>10</option><option value={25}>25</option><option value={50}>50</option></select></div>
        <div>{`${(internalPage - 1) * internalPageSize + 1}-${Math.min(internalPage * internalPageSize, totalRows)} of ${totalRows}`}</div>
        <div className="flex items-center gap-2"><Button variant="ghost" size="sm" onClick={() => setInternalPage(p => p - 1)} disabled={internalPage === 1}>&lt;</Button><span>Page {internalPage} of {pageCount}</span><Button variant="ghost" size="sm" onClick={() => setInternalPage(p => p + 1)} disabled={internalPage === pageCount}>&gt;</Button></div>
      </div>
    </div>
  );
}