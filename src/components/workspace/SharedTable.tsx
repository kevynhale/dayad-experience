import React, { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowUp, ArrowDown, SlidersHorizontal, Search, Eye, EyeOff, MoreVertical, List, LayoutGrid, Filter, X, Plus } from 'lucide-react';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Checkbox } from '@/components/ui/checkbox';

export type ColumnDef<T> = {
  accessorKey: keyof T | 'actions';
  header: string;
  cell?: (row: T) => React.ReactNode;
  enableSorting?: boolean;
  enableHiding?: boolean;
  type?: 'string' | 'number' | 'enum';
  options?: string[]; // for enum columns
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
};

type FilterOp = 'equals' | 'contains' | 'not_equals' | 'gt' | 'lt';
type FilterLogic = 'AND' | 'OR';

type TableFilter = {
  id: string;
  column: string;
  op: FilterOp;
  value: any;
  logic: FilterLogic;
};

function getDefaultOp(type: string): FilterOp {
  if (type === 'number') return 'equals';
  if (type === 'enum') return 'equals';
  return 'contains';
}

export function SharedTable<T extends { id: string }>({
  data,
  columns,
  onRowClick,
  selectActions = [],
  rowActions = [],
  renderCard,
}: SharedTableProps<T>) {
  // State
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

  // Filter bar state
  const [filterBarOpen, setFilterBarOpen] = useState(false);
  const [filters, setFilters] = useState<TableFilter[]>([]);

  // Filtering
  const filteredData = useMemo(() => {
    let filtered = data;
    // Apply search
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
    // Apply filters
    if (filters.length > 0) {
      filtered = filtered.filter(row => {
        let result = filters[0] ? applyFilter(row, filters[0]) : true;
        for (let i = 1; i < filters.length; i++) {
          const f = filters[i];
          if (f.logic === 'AND') {
            result = result && applyFilter(row, f);
          } else {
            result = result || applyFilter(row, f);
          }
        }
        return result;
      });
    }
    return filtered;
  }, [data, search, columns, filters]);

  function applyFilter(row: T, filter: TableFilter) {
    const col = columns.find(c => String(c.accessorKey) === filter.column);
    if (!col) return true;
    const value = row[col.accessorKey as keyof T];
    if (col.type === 'enum' && Array.isArray(col.options)) {
      if (filter.op === 'equals') return value === filter.value;
      if (filter.op === 'not_equals') return value !== filter.value;
    }
    if (col.type === 'number') {
      if (filter.op === 'equals') return Number(value) === Number(filter.value);
      if (filter.op === 'gt') return Number(value) > Number(filter.value);
      if (filter.op === 'lt') return Number(value) < Number(filter.value);
      if (filter.op === 'not_equals') return Number(value) !== Number(filter.value);
    }
    // string
    if (filter.op === 'contains') return String(value).toLowerCase().includes(String(filter.value).toLowerCase());
    if (filter.op === 'equals') return String(value) === String(filter.value);
    if (filter.op === 'not_equals') return String(value) !== String(filter.value);
    return true;
  }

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

  // --- Select Actions Bar ---
  const selectActionsBar = (
    <div className="flex items-center w-full min-h-[40px] mb-2 bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 gap-2">
      {selectActions.map(action => (
        (!action.showIf || action.showIf(selectedRows)) && (
          <Button
            key={action.label}
            size="sm"
            variant="outline"
            className="flex items-center gap-1"
            onClick={() => action.onClick(selectedRows)}
          >
            {action.icon}
            {action.label}
          </Button>
        )
      ))}
      <span className="text-sm text-gray-700 font-medium ml-2">
        {selected.length} selected
      </span>
      <Button
        variant="ghost"
        size="sm"
        className="ml-2"
        onClick={() => setSelected([])}
      >
        Clear
      </Button>
    </div>
  );

  // --- Filter Bar ---
  function renderFilterBar() {
    return (
      <div className={`overflow-hidden transition-all duration-300 bg-gray-50 border-b border-gray-200 ${filterBarOpen ? 'max-h-[200px] py-4' : 'max-h-0 py-0'}`}>
        <div className="flex flex-wrap items-center gap-3 px-4">
          {filters.map((filter, idx) => {
            const col = columns.find(c => String(c.accessorKey) === filter.column);
            if (!col) return null;
            // Operator options
            let opOptions: { value: FilterOp; label: string }[] = [];
            if (col.type === 'enum') {
              opOptions = [
                { value: 'equals', label: 'is' },
                { value: 'not_equals', label: 'is not' },
              ];
            } else if (col.type === 'number') {
              opOptions = [
                { value: 'equals', label: '=' },
                { value: 'gt', label: '>' },
                { value: 'lt', label: '<' },
                { value: 'not_equals', label: '≠' },
              ];
            } else {
              opOptions = [
                { value: 'contains', label: 'contains' },
                { value: 'equals', label: 'is' },
                { value: 'not_equals', label: 'is not' },
              ];
            }
            return (
              <div key={filter.id} className="flex items-center gap-2 bg-white border border-gray-200 rounded px-2 py-1">
                {idx > 0 && (
                  <select
                    className="border border-gray-300 rounded px-1 py-0.5 text-xs"
                    value={filter.logic}
                    onChange={e => {
                      const logic = e.target.value as FilterLogic;
                      setFilters(f => f.map((filt, i) => i === idx ? { ...filt, logic } : filt));
                    }}
                  >
                    <option value="AND">AND</option>
                    <option value="OR">OR</option>
                  </select>
                )}
                <select
                  className="border border-gray-300 rounded px-1 py-0.5 text-xs"
                  value={filter.column}
                  onChange={e => {
                    const newCol = e.target.value;
                    const colDef = columns.find(c => String(c.accessorKey) === newCol);
                    setFilters(f => f.map((filt, i) =>
                      i === idx
                        ? {
                            ...filt,
                            column: newCol,
                            op: getDefaultOp(colDef?.type || 'string'),
                            value: '',
                          }
                        : filt
                    ));
                  }}
                >
                  {columns.map(c => (
                    <option key={String(c.accessorKey)} value={String(c.accessorKey)}>
                      {c.header}
                    </option>
                  ))}
                </select>
                <select
                  className="border border-gray-300 rounded px-1 py-0.5 text-xs"
                  value={filter.op}
                  onChange={e => {
                    const op = e.target.value as FilterOp;
                    setFilters(f => f.map((filt, i) => i === idx ? { ...filt, op } : filt));
                  }}
                >
                  {opOptions.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
                {col.type === 'enum' && Array.isArray(col.options) ? (
                  <select
                    className="border border-gray-300 rounded px-1 py-0.5 text-xs"
                    value={filter.value}
                    onChange={e => {
                      setFilters(f => f.map((filt, i) => i === idx ? { ...filt, value: e.target.value } : filt));
                    }}
                  >
                    <option value="">Select...</option>
                    {col.options.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                ) : (
                  <Input
                    className="w-24 h-7 text-xs"
                    value={filter.value}
                    onChange={e => setFilters(f => f.map((filt, i) => i === idx ? { ...filt, value: e.target.value } : filt))}
                    placeholder="Value"
                  />
                )}
                <button
                  className="p-1 rounded hover:bg-gray-100"
                  onClick={() => setFilters(f => f.filter((_, i) => i !== idx))}
                  type="button"
                  aria-label="Remove filter"
                >
                  <X className="w-4 h-4 text-gray-400" />
                </button>
              </div>
            );
          })}
          <Button
            variant="ghost"
            size="icon"
            className="w-8 h-8"
            onClick={() => {
              // Add a new filter for the first column by default
              const firstCol = columns[0];
              setFilters(f => [
                ...f,
                {
                  id: Math.random().toString(36).slice(2),
                  column: String(firstCol.accessorKey),
                  op: getDefaultOp(firstCol.type || 'string'),
                  value: '',
                  logic: 'AND' as FilterLogic,
                },
              ]);
            }}
            aria-label="Add filter"
          >
            <Plus className="w-5 h-5" />
          </Button>
          {filters.length > 0 && (
            <>
              <Button
                variant="outline"
                size="sm"
                className="ml-2"
                onClick={() => setFilters([])}
              >
                Clear all
              </Button>
            </>
          )}
        </div>
      </div>
    );
  }

  // --- Top bar layout ---
  return (
    <div className="flex flex-col h-full">
      {/* Top bar: search left, controls right */}
      <div className="flex items-center justify-between mb-2 gap-2 flex-wrap">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Search..."
              className="pl-10 bg-gray-100 rounded-md border-none w-64"
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
            />
          </div>
        </div>
        <div className="flex items-center gap-1 ml-auto">
          {/* Filters icon (no popover, just icon) */}
          <Button
            variant={filterBarOpen ? "secondary" : "ghost"}
            size="icon"
            className="w-8 h-8"
            aria-label="Filters"
            onClick={() => setFilterBarOpen(v => !v)}
          >
            <Filter className="w-5 h-5" />
          </Button>
          {/* Rows/Cards toggle icon (only if renderCard is provided) */}
          {renderCard && (
            <Button
              variant="ghost"
              size="icon"
              className="w-8 h-8"
              aria-label={view === 'list' ? 'Show cards' : 'Show rows'}
              onClick={() => setView(view === 'list' ? 'card' : 'list')}
            >
              {view === 'list' ? <LayoutGrid className="w-5 h-5" /> : <List className="w-5 h-5" />}
            </Button>
          )}
          {/* Columns config icon (sliders), icon only, floats right */}
          <Popover open={columnFilterOpen} onOpenChange={setColumnFilterOpen}>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon" className="w-8 h-8" aria-label="Columns">
                <SlidersHorizontal className="w-5 h-5" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-56 p-2" sideOffset={16}>
              <div className="font-semibold mb-2">Show/hide columns</div>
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
      </div>
      {/* Filter bar */}
      {renderFilterBar()}
      {/* Select actions bar */}
      {selected.length > 0 && selectActions.length > 0 && selectActionsBar}
      {/* Table or Card View */}
      <div className="flex-1 overflow-y-auto">
        {view === 'list' ? (
          <div className="border border-gray-200 rounded-lg">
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
                        <Button variant="ghost" size="icon" className={`w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity`} style={{ opacity: hoveredRowId === row.id ? 1 : undefined }} onClick={e => { e.stopPropagation(); setRowMenuOpen(row.id === rowMenuOpen ? null : row.id); }} tabIndex={-1}><MoreVertical className="w-5 h-5" /></Button>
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