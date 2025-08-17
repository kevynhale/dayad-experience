import React, { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowUp, ArrowDown, SlidersHorizontal, Search, MoreVertical, List, LayoutGrid, Filter, X, Calendar, LayoutDashboard } from 'lucide-react';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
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
  data: T[];
  columns: ColumnDef<T>[];
  onRowClick?: (row: T) => void;
  selectActions?: SharedTableAction<T>[];
  rowActions?: SharedTableAction<T>[];
  renderCard?: (row: T) => React.ReactNode;
  renderKanbanCard?: (row: T) => React.ReactNode;
  kanbanConfig?: {
    groupBy: keyof T;
    sortBy: keyof T;
    groupOrder?: string[];
  };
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

// --- Dropdown search for enum/lookup columns ---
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

// --- Date filter for date columns ---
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
  renderKanbanCard,
  kanbanConfig,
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
  const [view, setView] = useState<'list' | 'card' | 'kanban'>(renderCard ? 'card' : 'list');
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

  // Slide-down filter panel state
  const [filterPanelOpen, setFilterPanelOpen] = useState(false);
  // For each filterable column, store selected values (array of strings)
  const [filters, setFilters] = useState<Record<string, any>>({});

  // Filtering
  const filteredData = useMemo(() => {
    let filtered = data;
    if (search.trim()) {
      filtered = filtered.filter(row =>
        columns.some(col => {
          const value = row[col.accessorKey as keyof T];
          if (typeof value === 'string' || typeof value === 'number') {
            return String(value).toLowerCase().includes(search.toLowerCase());
          }
          return false;
        })
      );
    }
    if (filterableColumns && filterableColumns.length > 0 && Object.keys(filters).length > 0) {
      filtered = filtered.filter(row => {
        return filterableColumns.every(col => {
          const selected = filters[String(col.key)];
          if (!selected || selected.length === 0 || selected[0] === "all") return true;
          // --- Custom filter logic for type ---
          if (col.type === "date") {
            const filterVal = selected[0];
            const filterType = selected[1] || "on";
            if (!filterVal) return true;
            const rowDate = row[col.key];
            if (!(rowDate instanceof Date)) return true;
            const filterDate = new Date(filterVal);
            if (filterType === "on") {
              return rowDate.toDateString() === filterDate.toDateString();
            } else if (filterType === "before") {
              return rowDate < filterDate;
            } else if (filterType === "after") {
              return rowDate > filterDate;
            }
            return true;
          }
          // --- For enum/searchable dropdown ---
          if (col.type === "enum" && col.options) {
            return selected.includes(String(row[col.key]?.title || row[col.key]));
          }
          // --- For status dropdown ---
          if (col.type === "status") {
            return selected.includes(String(row[col.key]));
          }
          // --- Default: string/number ---
          return selected.includes(String(row[col.key]));
        });
      });
    }
    return filtered;
  }, [data, search, columns, filters, filterableColumns]);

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
  const totalRows = typeof total === "number" ? total : sortedData.length;
  const pageCount = Math.ceil(totalRows / internalPageSize);
  const pagedData = sortedData.slice((internalPage - 1) * internalPageSize, page * internalPageSize);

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
    if (onSortChange) {
      onSortChange(String(key), sortConfig.direction === 'asc' ? 'desc' : 'asc');
    }
  }

  // Selected rows
  const selectedRows = data.filter(row => selected.includes(row.id));

  // --- Top bar layout ---
  const filterable = !!filterableColumns && Array.isArray(filterableColumns) && filterableColumns.length > 0;
  const isFilterActive = Object.values(filters).some(arr => arr && arr.length > 0 && arr[0] !== "all");

  // --- Selection mode layout ---
  const selectionBar = (
    <div className="flex items-center w-full min-h-[40px]">
      <div className="flex items-center gap-2 flex-shrink-0">
        <div className="relative w-56 ml-0">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <Search className="w-5 h-5" />
          </span>
          <Input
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
        <Button
          className="text-base font-normal text-black hover:underline"
          variant="ghost"
          onClick={() => setSelected([])}
          tabIndex={0}
          type="button"
        >
          Clear
        </Button>
      </div>
      <div className="flex-1" />
      <div className="flex items-center gap-2 flex-shrink-0">
        <TooltipProvider>
          {selectActions.map(action => (
            (!action.showIf || action.showIf(selectedRows)) && (
              <Tooltip key={action.label}>
                <TooltipTrigger asChild>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="w-8 h-8"
                    onClick={() => action.onClick(selectedRows)}
                  >
                    {action.icon}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>{action.label}</TooltipContent>
              </Tooltip>
            )
          ))}
          <div className="h-6 w-px bg-gray-200 mx-2" />
          {renderCard && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-8 h-8"
                  aria-label={view === 'card' ? "Switch to list view" : "Switch to card view"}
                  onClick={() => setView(view === 'card' ? 'list' : 'card')}
                >
                  {view === 'card' ? <List className="w-5 h-5" /> : <LayoutGrid className="w-5 h-5" />}
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                {view === 'card' ? "List view" : "Card view"}
              </TooltipContent>
            </Tooltip>
          )}
          {filterable && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant={filterPanelOpen ? "secondary" : isFilterActive ? "secondary" : "ghost"}
                  size="icon"
                  className={`w-8 h-8 ${isFilterActive ? "bg-blue-100 text-blue-700" : ""}`}
                  aria-label="Filters"
                  onClick={() => setFilterPanelOpen(v => !v)}
                >
                  <Filter className="w-5 h-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Filter</TooltipContent>
            </Tooltip>
          )}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="w-8 h-8"
                aria-label="Table settings"
                onClick={() => setColumnFilterOpen(true)}
              >
                <SlidersHorizontal className="w-5 h-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Table settings</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </div>
  );

  // --- Default bar (when no selection) ---
  const defaultBar = (
    <div className="flex items-center w-full min-h-[40px]">
      <div className="flex items-center gap-2 flex-shrink-0">
        <div className="relative w-56 ml-0">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <Search className="w-5 h-5" />
          </span>
          <Input
            className="w-full pl-10 pr-3 py-2 rounded bg-gray-100 text-gray-700 placeholder-gray-500 focus:outline-none focus:bg-gray-100 border-0 shadow-none"
            placeholder="Search..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            type="text"
            aria-label="Search"
          />
        </div>
      </div>
      <div className="flex-1" />
      <div className="flex items-center gap-2 flex-shrink-0">
        <TooltipProvider>
          {renderCard && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-8 h-8"
                  aria-label={view === 'card' ? "Switch to list view" : "Switch to card view"}
                  onClick={() => setView(view === 'card' ? 'list' : 'card')}
                >
                  {view === 'card' ? <List className="w-5 h-5" /> : <LayoutGrid className="w-5 h-5" />}
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                {view === 'card' ? "List view" : "Card view"}
              </TooltipContent>
            </Tooltip>
          )}
          {renderKanbanCard && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-8 h-8"
                  aria-label="Switch to Kanban view"
                  onClick={() => setView('kanban')}
                >
                  <LayoutDashboard className="w-5 h-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Kanban view</TooltipContent>
            </Tooltip>
          )}
          {filterable && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant={filterPanelOpen ? "secondary" : isFilterActive ? "secondary" : "ghost"}
                  size="icon"
                  className={`w-8 h-8 ${isFilterActive ? "bg-blue-100 text-blue-700" : ""}`}
                  aria-label="Filters"
                  onClick={() => setFilterPanelOpen(v => !v)}
                >
                  <Filter className="w-5 h-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Filter</TooltipContent>
            </Tooltip>
          )}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="w-8 h-8"
                aria-label="Table settings"
                onClick={() => setColumnFilterOpen(true)}
              >
                <SlidersHorizontal className="w-5 h-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Table settings</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </div>
  );

  // --- Table rendering ---
  function renderTable() {
    return (
      <div className="w-full overflow-x-auto border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>
                <Checkbox
                  checked={allSelected}
                  indeterminate={someSelected}
                  onCheckedChange={handleSelectAll}
                  aria-label="Select all"
                />
              </TableHead>
              {columns.map(col =>
                visibleColumns[String(col.accessorKey)] ? (
                  <TableHead
                    key={String(col.accessorKey)}
                    className="cursor-pointer select-none"
                    onClick={() => col.accessorKey !== 'actions' && handleSort(col.accessorKey)}
                  >
                    <div className="flex items-center gap-1">
                      {col.header}
                      {sortConfig.key === col.accessorKey && (
                        sortConfig.direction === 'asc' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />
                      )}
                    </div>
                  </TableHead>
                ) : null
              )}
              {rowActions.length > 0 && <TableHead>Actions</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <>
                <SkeletonRow columns={columns.length + 1 + (rowActions.length > 0 ? 1 : 0)} />
                <SkeletonRow columns={columns.length + 1 + (rowActions.length > 0 ? 1 : 0)} />
                <SkeletonRow columns={columns.length + 1 + (rowActions.length > 0 ? 1 : 0)} />
              </>
            ) : pagedData.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length + 2} className="text-center py-12 text-gray-400 text-lg">
                  <div className="flex flex-col items-center justify-center">
                    <svg width="48" height="48" fill="none" viewBox="0 0 48 48" className="mb-3">
                      <circle cx="24" cy="24" r="22" stroke="#e5e7eb" strokeWidth="4" fill="#f7f7f7"/>
                      <rect x="14" y="20" width="20" height="2" rx="1" fill="#e5e7eb"/>
                      <rect x="14" y="26" width="20" height="2" rx="1" fill="#e5e7eb"/>
                    </svg>
                    <div>No data found.</div>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              pagedData.map(row => (
                <TableRow
                  key={row.id}
                  className="hover:bg-gray-50 cursor-pointer"
                  onClick={() => onRowClick && onRowClick(row)}
                  onMouseEnter={() => setHoveredRowId(row.id)}
                  onMouseLeave={() => setHoveredRowId(null)}
                >
                  <TableCell>
                    <Checkbox
                      checked={selected.includes(row.id)}
                      onCheckedChange={() => toggleSelect(row.id)}
                      aria-label={`Select row`}
                      onClick={e => e.stopPropagation()}
                    />
                  </TableCell>
                  {columns.map(col =>
                    visibleColumns[String(col.accessorKey)] ? (
                      <TableCell key={String(col.accessorKey)}>
                        {col.cell ? col.cell(row) : String(row[col.accessorKey as keyof T] ?? '')}
                      </TableCell>
                    ) : null
                  )}
                  {rowActions.length > 0 && (
                    <TableCell>
                      <Popover open={rowMenuOpen === row.id} onOpenChange={open => setRowMenuOpen(open ? row.id : null)}>
                        <PopoverTrigger asChild>
                          <Button variant="ghost" size="icon" className="w-8 h-8">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-40 p-1">
                          {rowActions.map(action => (
                            <Button
                              key={action.label}
                              variant="ghost"
                              className="w-full justify-start"
                              onClick={e => {
                                e.stopPropagation();
                                action.onClick(row);
                                setRowMenuOpen(null);
                              }}
                            >
                              {action.icon}
                              {action.label}
                            </Button>
                          ))}
                        </PopoverContent>
                      </Popover>
                    </TableCell>
                  )}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    );
  }

  // --- Card rendering ---
  function renderCards() {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {loading ? (
          <>
            <div className="col-span-1 bg-gray-100 rounded-lg h-32 animate-pulse" />
            <div className="col-span-1 bg-gray-100 rounded-lg h-32 animate-pulse" />
            <div className="col-span-1 bg-gray-100 rounded-lg h-32 animate-pulse" />
          </>
        ) : pagedData.length === 0 ? (
          <div className="col-span-full text-center text-gray-400 py-8">No data found.</div>
        ) : (
          pagedData.map(row => (
            <div
              key={row.id}
              className="border rounded-lg p-4 bg-white hover:shadow cursor-pointer"
              onClick={() => onRowClick && onRowClick(row)}
            >
              {renderCard ? renderCard(row) : <pre>{JSON.stringify(row, null, 2)}</pre>}
            </div>
          ))
        )}
      </div>
    );
  }

  // --- Kanban rendering ---
  function renderKanban() {
    if (!kanbanConfig || !renderKanbanCard) return null;

    const groupedData = sortedData.reduce((acc, row) => {
      const groupKey = String(row[kanbanConfig.groupBy]);
      if (!acc[groupKey]) acc[groupKey] = [];
      acc[groupKey].push(row);
      return acc;
    }, {} as Record<string, T[]>);

    const groupOrder = kanbanConfig.groupOrder || Object.keys(groupedData);

    return (
      <div className="flex gap-4 overflow-x-auto pb-4">
        {groupOrder.map(groupKey => (
          <div key={groupKey} className="w-72 flex-shrink-0 bg-gray-100 rounded-lg">
            <h3 className="font-semibold p-3 border-b">{groupKey} ({groupedData[groupKey]?.length || 0})</h3>
            <div className="p-2 space-y-2 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 250px)' }}>
              {(groupedData[groupKey] || []).map(row => (
                <div key={row.id} onClick={() => onRowClick && onRowClick(row)}>
                  {renderKanbanCard(row)}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  // --- Column settings popover ---
  function renderColumnSettings() {
    return (
      <Popover open={columnFilterOpen} onOpenChange={setColumnFilterOpen}>
        <PopoverTrigger asChild>
          <Button variant="ghost" size="icon" className="w-8 h-8">
            <SlidersHorizontal className="w-5 h-5" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-64 p-2">
          <div className="font-semibold mb-2">Column visibility</div>
          {columns.map(col => (
            <div key={String(col.accessorKey)} className="flex items-center gap-2 mb-1">
              <Checkbox
                checked={visibleColumns[String(col.accessorKey)]}
                onCheckedChange={() => handleToggleColumn(String(col.accessorKey))}
                id={`col-${String(col.accessorKey)}`}
              />
              <label htmlFor={`col-${String(col.accessorKey)}`}>{col.header}</label>
            </div>
          ))}
        </PopoverContent>
      </Popover>
    );
  }

  // --- Filter panel ---
  function renderFilterPanel() {
    if (!filterable) return null;
    return (
      <div className={`overflow-hidden transition-all duration-300 ${filterPanelOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="flex items-center gap-4 p-4 border-b">
          {filterableColumns.map(col => {
            // Dropdown search for enum/lookup
            if (col.type === "enum" && col.options) {
              return (
                <div key={String(col.key)} className="flex flex-col">
                  <label className="text-xs font-semibold mb-1">{col.label}</label>
                  <DropdownSearch
                    options={col.options}
                    value={filters[String(col.key)]?.[0] || ''}
                    onChange={v => setFilters(prev => ({ ...prev, [String(col.key)]: [v] }))}
                    placeholder="All"
                  />
                </div>
              );
            }
            // Dropdown for status
            if (col.type === "status" && col.options) {
              return (
                <div key={String(col.key)} className="flex flex-col">
                  <label className="text-xs font-semibold mb-1">{col.label}</label>
                  <select
                    className="border border-gray-300 rounded px-2 py-2 text-sm bg-white text-gray-900"
                    value={filters[String(col.key)]?.[0] || ''}
                    onChange={e => setFilters(prev => ({ ...prev, [String(col.key)]: [e.target.value] }))}
                  >
                    <option value="">All</option>
                    {col.options.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              );
            }
            // Date filter
            if (col.type === "date") {
              const filterVal = filters[String(col.key)]?.[0] || '';
              const filterType = filters[String(col.key)]?.[1] || 'on';
              return (
                <div key={String(col.key)} className="flex flex-col">
                  <label className="text-xs font-semibold mb-1">{col.label}</label>
                  <DateFilter
                    value={filterVal}
                    onChange={v => setFilters(prev => ({ ...prev, [String(col.key)]: [v, filterType] }))}
                    type={filterType}
                    onTypeChange={t => setFilters(prev => ({ ...prev, [String(col.key)]: [filterVal, t] }))}
                  />
                </div>
              );
            }
            // Default: dropdown
            return (
              <div key={String(col.key)} className="flex flex-col">
                <label className="text-xs font-semibold mb-1">{col.label}</label>
                <select
                  className="border border-gray-300 rounded px-2 py-2 text-sm bg-white text-gray-900"
                  value={filters[String(col.key)]?.[0] || ''}
                  onChange={e => setFilters(prev => ({ ...prev, [String(col.key)]: [e.target.value] }))}
                >
                  <option value="">All</option>
                  {getUniqueValues(data, col.key as keyof T).map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            );
          })}
          {isFilterActive && (
            <Button variant="ghost" size="sm" onClick={() => setFilters({})} className="ml-auto self-end mb-1">
              <X className="w-4 h-4 mr-1" />
              Clear filters
            </Button>
          )}
        </div>
      </div>
    );
  }

  // --- Pagination ---
  function renderPagination() {
    return (
      <div className="flex items-center justify-between mt-4 text-sm">
        <div>
          Rows per page:
          <select
            value={internalPageSize}
            onChange={e => {
              setInternalPageSize(Number(e.target.value));
              setInternalPage(1);
              if (onPageSizeChange) onPageSizeChange(Number(e.target.value));
            }}
            className="ml-2 border rounded-md px-2 py-1"
          >
            {[10, 25, 50, 100].map(n => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>
        <div>{`${(internalPage - 1) * internalPageSize + 1}-${Math.min(internalPage * internalPageSize, totalRows)} of ${totalRows}`}</div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => {
            setInternalPage(p => Math.max(1, p - 1));
            if (onPageChange) onPageChange(Math.max(1, internalPage - 1));
          }} disabled={internalPage === 1}>&lt;</Button>
          <span>Page {internalPage} of {pageCount}</span>
          <Button variant="ghost" size="sm" onClick={() => {
            setInternalPage(p => Math.min(pageCount, p + 1));
            if (onPageChange) onPageChange(Math.min(pageCount, internalPage + 1));
          }} disabled={internalPage === pageCount}>&gt;</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="mb-4">
        {selected.length > 0 ? selectionBar : defaultBar}
        {renderFilterPanel()}
      </div>
      <div className="pb-4" /> {/* Add padding below search/filter row */}
      <div className="flex-1 overflow-y-auto">
        {view === 'card' && renderCard ? renderCards() : view === 'kanban' && renderKanbanCard ? renderKanban() : renderTable()}
      </div>
      <div className="mt-2 flex items-center justify-end">
        {renderColumnSettings()}
      </div>
      {view !== 'kanban' && renderPagination()}
    </div>
  );
}