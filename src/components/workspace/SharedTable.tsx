import React, { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowUp, ArrowDown, SlidersHorizontal, Search, Eye, EyeOff, MoreVertical, List, LayoutGrid, Filter, X, Check } from 'lucide-react';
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

export function SharedTable<T extends { id: string }>({
  data,
  columns,
  onRowClick,
  selectActions = [],
  rowActions = [],
  renderCard,
  filterableColumns = [],
}: SharedTableProps<T>) {
  const [view, setView] = useState<'list' | 'card'>(renderCard ? 'card' : 'list');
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
  const [hoveredRowId, setHoveredRowId] = useState<string | null>(null);
  const [rowMenuOpen, setRowMenuOpen] = useState<string | null>(null);

  // Slide-down filter panel state
  const [filterPanelOpen, setFilterPanelOpen] = useState(false);
  // For each filterable column, store selected values (array of strings)
  const [filters, setFilters] = useState<Record<string, string[]>>({});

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
          if (!selected || selected.length === 0) return true;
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

  // Selected rows
  const selectedRows = data.filter(row => selected.includes(row.id));

  // --- Top bar layout ---
  const filterable = !!filterableColumns && Array.isArray(filterableColumns) && filterableColumns.length > 0;
  const isFilterActive = Object.values(filters).some(arr => arr && arr.length > 0);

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

  return (
    <div className="flex flex-col h-full">
      {/* Top bar: selection or default */}
      {selected.length > 0 ? selectionBar : defaultBar}
      {/* Slide-down filter panel */}
      {filterable && (
        <div
          className={`overflow-hidden transition-all duration-300`}
          style={{
            maxHeight: filterPanelOpen ? 120 : 0,
            opacity: filterPanelOpen ? 1 : 0,
            marginBottom: filterPanelOpen ? 24 : 0,
            paddingBottom: filterPanelOpen ? 16 : 0,
          }}
        >
          <div className="flex gap-6 px-1 py-3 bg-gray-50 border-b border-gray-200 rounded-b items-end">
            {filterableColumns.map(col => {
              const values = getUniqueValues(data, col.key);
              const selectedValues = filters[String(col.key)] || [];
              // Compose summary for trigger
              const summary = selectedValues.length === 0
                ? `All ${col.label.toLowerCase()}`
                : selectedValues.length === 1
                  ? selectedValues[0]
                  : `${selectedValues.length} selected`;
              return (
                <div key={String(col.key)} className="flex flex-col min-w-[180px]">
                  <Select
                    multiple
                    value={selectedValues}
                    onValueChange={(vals: string[]) => {
                      setFilters(prev => ({ ...prev, [String(col.key)]: vals }));
                      setPage(1);
                    }}
                  >
                    <SelectTrigger className="w-full min-w-[160px]">
                      <SelectValue placeholder={`All ${col.label.toLowerCase()}`}>
                        {summary}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="" disabled>
                        <span className="text-xs text-gray-500">{col.label}</span>
                      </SelectItem>
                      {values.map(val => (
                        <SelectItem key={val} value={val}>
                          <span className="flex items-center">
                            <Checkbox
                              checked={selectedValues.includes(val)}
                              className="mr-2 w-4 h-4"
                              tabIndex={-1}
                              onClick={e => e.preventDefault()}
                              readOnly
                            />
                            {val}
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              );
            })}
            {/* Clear filters X */}
            <Button
              variant="ghost"
              size="icon"
              className="w-8 h-8 ml-2"
              aria-label="Clear filters"
              onClick={() => setFilters({})}
              style={{ alignSelf: "center" }}
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>
      )}
      {/* Table or Card View */}
      <div className="flex-1 overflow-y-auto">
        {view === 'list' ? (
          <div className="border border-gray-200 rounded-lg" style={{ overflowX: "auto" }}>
            <Table>
              <TableHeader className="sticky top-0 bg-white z-10">
                <TableRow>
                  <TableHead className="w-[50px]"><Checkbox checked={allSelected} indeterminate={someSelected} onCheckedChange={handleSelectAll} aria-label="Select all" /></TableHead>
                  {columns.map(col => visibleColumns[String(col.accessorKey)] && (<TableHead key={String(col.accessorKey)}><button className="flex items-center gap-2 p-0 bg-transparent border-0 font-semibold" onClick={() => col.enableSorting !== false && handleSort(col.accessorKey)} disabled={col.enableSorting === false}>{col.header}{col.enableSorting !== false && sortConfig?.key === col.accessorKey && (sortConfig.direction === 'asc' ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />)}</button></TableHead>))}
                  <TableHead className="w-[40px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pagedData.map(row => (
                  <TableRow key={row.id} onClick={() => onRowClick?.(row)} className={onRowClick ? 'cursor-pointer group' : 'group'} onMouseEnter={() => setHoveredRowId(row.id)} onMouseLeave={() => setHoveredRowId(null)}>
                    <TableCell><Checkbox checked={selected.includes(row.id)} onCheckedChange={() => toggleSelect(row.id)} aria-label={`Select row`} onClick={e => e.stopPropagation()} /></TableCell>
                    {columns.map(col => visibleColumns[String(col.accessorKey)] && (<TableCell key={String(col.accessorKey)}>{col.cell ? col.cell(row) : String(row[col.accessorKey as keyof T] ?? '')}</TableCell>))}
                    <TableCell className="w-[40px] text-right">
                      <div className="relative">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button variant="ghost" size="icon" className={`w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity`} style={{ opacity: hoveredRowId === row.id ? 1 : undefined }} onClick={e => { e.stopPropagation(); setRowMenuOpen(row.id === rowMenuOpen ? null : row.id); }} tabIndex={-1}><MoreVertical className="w-5 h-5" /></Button>
                            </TooltipTrigger>
                            <TooltipContent>Row actions</TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                        {rowMenuOpen === row.id && (<div className="absolute right-0 top-8 z-50 bg-white border border-gray-200 rounded shadow-lg min-w-[160px]">{rowActions.map(action => ((!action.showIf || action.showIf(row)) && (<button key={action.label} className="w-full text-left flex items-center gap-2 px-4 py-2 hover:bg-gray-100" onClick={e => { e.stopPropagation(); action.onClick(row); setRowMenuOpen(null); }}>{action.icon}{action.label}</button>)))}</div>)}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pagedData.map(row => renderCard && <div key={row.id}>{renderCard(row)}</div>)}
          </div>
        )}
      </div>
      {/* Pagination */}
      <div className="flex items-center justify-between mt-4 text-sm">
        <div>Rows per page: <select value={rowsPerPage} onChange={(e) => { setRowsPerPage(Number(e.target.value)); setPage(1); }} className="ml-2 border rounded-md px-2 py-1"><option value={10}>10</option><option value={25}>25</option><option value={50}>50</option></select></div>
        <div>{`${(page - 1) * rowsPerPage + 1}-${Math.min(page * rowsPerPage, total)} of ${total}`}</div>
        <div className="flex items-center gap-2"><Button variant="ghost" size="sm" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>&lt;</Button><span>Page {page} of {pageCount}</span><Button variant="ghost" size="sm" onClick={() => setPage(p => Math.min(pageCount, p + 1))} disabled={page === pageCount}>&gt;</Button></div>
      </div>
    </div>
  );
}