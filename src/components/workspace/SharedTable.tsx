import React, { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowUp, ArrowDown, SlidersHorizontal, Search, Eye, EyeOff, MoreVertical, List, LayoutGrid, Filter, X, Check } from 'lucide-react';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Checkbox } from '@/components/ui/checkbox';

// Helper: get unique values for a column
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

  // Filter slideout state
  const [filterPanelOpen, setFilterPanelOpen] = useState(false);
  // For each filterable column, store selected values (array of strings)
  const [filters, setFilters] = useState<Record<string, string[]>>({});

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
    // Apply filterable column filters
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

  // --- Bulk Actions Bar (when rows are selected) ---
  const bulkActionsBar = (
    <div className="flex items-center w-full min-h-[40px] mb-2 bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 gap-2">
      {/* Bulk actions */}
      {selectActions.length > 0 && (
        <div className="flex items-center gap-2">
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
        </div>
      )}
      {/* Divider */}
      <div className="h-6 w-px bg-gray-200 mx-3" />
      {/* Selected count */}
      <span className="text-sm text-gray-700 font-medium">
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

  // --- Top bar layout ---
  const filterable = !!filterableColumns && Array.isArray(filterableColumns) && filterableColumns.length > 0;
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
          {/* Selected count to the right of search */}
          {selected.length > 0 && (
            <span className="ml-4 text-base text-gray-700 font-medium">{selected.length} selected</span>
          )}
        </div>
        <div className="flex items-center gap-1 ml-auto">
          {/* Filters icon (show if filterableColumns is provided, regardless of data) */}
          {filterable && (
            <Button
              variant={filterPanelOpen ? "secondary" : "ghost"}
              size="icon"
              className="w-8 h-8"
              aria-label="Filters"
              onClick={() => setFilterPanelOpen(v => !v)}
            >
              <Filter className="w-5 h-5" />
            </Button>
          )}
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
      {/* Filter slideout */}
      {filterable && (
        <div>
          <div
            className={`fixed top-0 right-0 h-full z-[120] bg-white border-l border-gray-200 shadow-2xl transition-transform duration-300`}
            style={{
              width: 320,
              minWidth: 320,
              maxWidth: 320,
              transform: filterPanelOpen ? 'translateX(0)' : `translateX(320px)`,
              pointerEvents: filterPanelOpen ? 'auto' : 'none',
            }}
            aria-hidden={!filterPanelOpen}
          >
            <div className="flex items-center justify-between px-6 pt-6 pb-2 border-b border-gray-200">
              <h2 className="text-xl font-semibold">Filter</h2>
              <button
                className="p-1 rounded hover:bg-gray-100"
                aria-label="Close"
                onClick={() => setFilterPanelOpen(false)}
                type="button"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="px-6 py-4 flex flex-col gap-6">
              {filterableColumns.map(col => {
                // Get all unique values for this column
                const values = getUniqueValues(data, col.key);
                const selectedValues = filters[String(col.key)] || [];
                return (
                  <div key={String(col.key)}>
                    <div className="font-medium mb-2">{col.label}</div>
                    <div className="flex flex-col gap-1">
                      {values.length === 0 ? (
                        <div className="text-gray-400 text-sm">No values</div>
                      ) : (
                        values.map(val => (
                          <label key={val} className="flex items-center gap-2 cursor-pointer">
                            <Checkbox
                              checked={selectedValues.includes(val)}
                              onCheckedChange={checked => {
                                setFilters(prev => {
                                  const prevVals = prev[String(col.key)] || [];
                                  if (checked) {
                                    return { ...prev, [String(col.key)]: [...prevVals, val] };
                                  } else {
                                    return { ...prev, [String(col.key)]: prevVals.filter(v => v !== val) };
                                  }
                                });
                              }}
                            />
                            <span className="text-base">{val}</span>
                          </label>
                        ))
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex justify-end gap-2 px-6 py-4 border-t border-gray-200">
              <Button
                variant="outline"
                onClick={() => {
                  setFilters({});
                  setFilterPanelOpen(false);
                }}
              >
                Clear
              </Button>
              <Button
                onClick={() => setFilterPanelOpen(false)}
                className="bg-black text-white hover:bg-gray-900"
              >
                Apply
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Bulk actions bar (when rows are selected) */}
      {selected.length > 0 && selectActions.length > 0 && bulkActionsBar}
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