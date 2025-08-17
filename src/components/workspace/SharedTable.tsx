import React, { useState, useMemo, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowUp, ArrowDown, SlidersHorizontal, Search, MoreVertical, List, LayoutGrid, LayoutDashboard, Filter, Plus } from 'lucide-react';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Checkbox } from '@/components/ui/checkbox';
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import { TableFiltersBar } from './TableFiltersBar';
import { WorkspaceLabel } from './WorkspaceLabel';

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
  // New props for hiding UI elements
  hideHeader?: boolean;
  hidePagination?: boolean;
  hideSearch?: boolean;
  hideActions?: boolean;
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

// Helper: guess label color by value
function getLabelColor(value: string) {
  const v = value.toLowerCase();
  if (["closed", "active", "completed", "high"].includes(v)) return "green";
  if (["pre-sale", "mid"].includes(v)) return "orange";
  if (["lost", "low"].includes(v)) return "red";
  if (["new"].includes(v)) return "purple";
  if (["closing", "in progress", "open"].includes(v)) return "blue";
  if (["high"].includes(v)) return "green";
  if (["mid"].includes(v)) return "yellow";
  if (["low"].includes(v)) return "red";
  return "gray";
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
  hideHeader = false,
  hidePagination = false,
  hideSearch = false,
  hideActions = false,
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
  const [filterChips, setFilterChips] = useState<any[]>([]);
  const [filterPanelOpen, setFilterPanelOpen] = useState(false);

  const filteredData = useMemo(() => {
    let filtered = data;
    if (!hideSearch && search.trim()) {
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
    if (filterChips.length > 0) {
      filtered = filtered.filter(row => {
        return filterChips.every(f => {
          const val = row[f.key as keyof T];
          if (f.operator === "has_value") {
            return val !== undefined && val !== null && val !== "";
          }
          if (f.type === "number") {
            const num = Number(val);
            if (f.operator === "is") return num === Number(f.value);
            if (f.operator === "gt") return num > Number(f.value);
            if (f.operator === "lt") return num < Number(f.value);
            if (f.operator === "between") return num >= Number(f.value[0]) && num <= Number(f.value[1]);
          }
          if (f.type === "date") {
            const dateVal = val ? new Date(val as string) : null;
            if (!dateVal) return false;
            if (f.operator === "is") return dateVal.toISOString().slice(0, 10) === f.value;
            if (f.operator === "before") return dateVal < new Date(f.value);
            if (f.operator === "after") return dateVal > new Date(f.value);
            if (f.operator === "between") return dateVal >= new Date(f.value[0]) && dateVal <= new Date(f.value[1]);
          }
          if (f.type === "enum" || f.type === "string" || f.type === "status") {
            if (f.operator === "is") {
              return Array.isArray(f.value) ? f.value.includes(String(val)) : String(val) === f.value;
            }
            if (f.operator === "is_not") return String(val) !== f.value;
          }
          if (f.type === "string" && f.operator === "contains") return String(val).toLowerCase().includes(String(f.value).toLowerCase());
          return true;
        });
      });
    }
    return filtered;
  }, [data, search, columns, filterChips, hideSearch]);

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

  function handleToggleColumn(key: string) {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  }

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

  const topBar = (
    <div className="flex items-center w-full min-h-[40px]">
      {!hideSearch && (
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
      )}
      <div className="flex-1" />
      {!hideActions && (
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
            {renderKanbanCard && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="w-8 h-8" onClick={() => setView('kanban')}>
                    <LayoutDashboard className="w-5 h-5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Kanban view</TooltipContent>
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
      )}
    </div>
  );

  function renderTable() {
    return (
      <div className="w-full overflow-x-auto border rounded-lg">
        <Table>
          {!hideHeader && (
            <TableHeader>
              <TableRow>
                <TableHead><Checkbox checked={allSelected} indeterminate={someSelected} onCheckedChange={handleSelectAll} aria-label="Select all" /></TableHead>
                {columns.map(col => visibleColumns[String(col.accessorKey)] && (
                  <TableHead key={String(col.accessorKey)} onClick={() => col.accessorKey !== 'actions' && handleSort(col.accessorKey)} className="cursor-pointer">
                    {col.header}
                    {sortConfig.key === col.accessorKey && (sortConfig.direction === 'asc' ? ' ▲' : ' ▼')}
                  </TableHead>
                ))}
                {rowActions.length > 0 && <TableHead>Actions</TableHead>}
              </TableRow>
            </TableHeader>
          )}
          <TableBody>
            {loading ? Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} columns={columns.length + 2} />) :
              pagedData.map(row => (
                <TableRow key={row.id} onClick={() => onRowClick && onRowClick(row)}>
                  <TableCell><Checkbox checked={selected.includes(row.id)} onCheckedChange={() => toggleSelect(row.id)} onClick={e => e.stopPropagation()} /></TableCell>
                  {columns.map(col => {
                    if (!visibleColumns[String(col.accessorKey)]) return null;
                    // If the column is a status/enum, render as WorkspaceLabel
                    if (col.type === "status" || col.type === "enum") {
                      const value = row[col.accessorKey as keyof T];
                      if (typeof value === "string") {
                        return (
                          <TableCell key={String(col.accessorKey)}>
                            <WorkspaceLabel color={getLabelColor(value)}>{value}</WorkspaceLabel>
                          </TableCell>
                        );
                      }
                      // If array of strings (e.g., multiple tags), render each
                      if (Array.isArray(value)) {
                        return (
                          <TableCell key={String(col.accessorKey)}>
                            {value.map((v: string) => (
                              <WorkspaceLabel key={v} color={getLabelColor(v)} className="mr-1">{v}</WorkspaceLabel>
                            ))}
                          </TableCell>
                        );
                      }
                    }
                    // If the cell is a custom cell, use it
                    if (col.cell) {
                      return <TableCell key={String(col.accessorKey)}>{col.cell(row)}</TableCell>;
                    }
                    // Default: plain text
                    return <TableCell key={String(col.accessorKey)}>{String(row[col.accessorKey as keyof T] ?? '')}</TableCell>;
                  })}
                  {rowActions.length > 0 && <TableCell>...</TableCell>}
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </div>
    );
  }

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
            <div key={row.id} className="border rounded-lg p-0 bg-white hover:shadow cursor-pointer" onClick={() => onRowClick && onRowClick(row)}>
              {renderCard ? renderCard(row) : <pre>{JSON.stringify(row, null, 2)}</pre>}
            </div>
          ))
        )}
      </div>
    );
  }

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
            <div className="p-2 space-y-2 overflow-y-auto flex-1 min-h-[60px]">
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

  function renderPagination() {
    return (
      <div className="flex items-center justify-between mt-4 text-sm">
        <div>Rows per page: <select value={internalPageSize} onChange={e => setInternalPageSize(Number(e.target.value))} className="ml-2 border rounded-md px-2 py-1"><option value={10}>10</option><option value={25}>25</option><option value={50}>50</option></select></div>
        <div>{`${(internalPage - 1) * internalPageSize + 1}-${Math.min(internalPage * internalPageSize, totalRows)} of ${totalRows}`}</div>
        <div className="flex items-center gap-2"><Button variant="ghost" size="sm" onClick={() => setInternalPage(p => p - 1)} disabled={internalPage === 1}>&lt;</Button><span>Page {internalPage} of {pageCount}</span><Button variant="ghost" size="sm" onClick={() => setInternalPage(p => p + 1)} disabled={internalPage === pageCount}>&gt;</Button></div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {!hideSearch && !hideActions && <div className="mb-4">{topBar}</div>}
      <div className={`overflow-hidden transition-all duration-300 ${filterPanelOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="py-1 px-1">
          <TableFiltersBar
            filters={filterChips}
            setFilters={setFilterChips}
            filterableColumns={filterableColumns.map(col => ({
              ...col,
              type: col.type || "string",
              options: col.options || (col.type === "enum" ? getUniqueValues(data, col.key) : undefined),
            }))}
          />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto pt-4">
        {view === 'card' && renderCard ? renderCards() : view === 'kanban' && renderKanbanCard ? renderKanban() : renderTable()}
      </div>
      {!hidePagination && renderPagination()}
    </div>
  );
}