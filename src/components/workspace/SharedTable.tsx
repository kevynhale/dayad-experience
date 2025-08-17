import React, { useState, useMemo, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowUp, ArrowDown, SlidersHorizontal, Search, MoreVertical, List, LayoutGrid, LayoutDashboard, Filter, X, Calendar } from 'lucide-react';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Checkbox } from '@/components/ui/checkbox';
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core';
import { SortableContext, useSortable, arrayMove, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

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

type KanbanConfig<T> = {
  groupBy: keyof T;
  sortBy?: keyof T;
  groupOrder: string[];
};

type SharedTableProps<T> = {
   T[];
  columns: ColumnDef<T>[];
  onRowClick?: (row: T) => void;
  selectActions?: SharedTableAction<T>[];
  rowActions?: SharedTableAction<T>[];
  renderCard?: (row: T) => React.ReactNode;
  renderKanbanCard?: (row: T, opts: { listeners?: any; attributes?: any; isDragging?: boolean }) => React.ReactNode;
  kanbanConfig?: KanbanConfig<T>;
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
  onDataChange?: ( T[]) => void;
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

// --- Kanban DnD helpers ---
function findCardColumn<T>(cardId: string, grouped: Record<string, T[]>): string | null {
  for (const col in grouped) {
    if (grouped[col].find((c: any) => c.id === cardId)) return col;
  }
  return null;
}

function SortableKanbanCard<T>({ item, renderKanbanCard }: { item: T; renderKanbanCard: (row: T, opts: { listeners?: any; attributes?: any; isDragging?: boolean }) => React.ReactNode }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: (item as any).id,
  });
  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 20 : 1,
  };
  return (
    <div ref={setNodeRef} style={style}>
      {renderKanbanCard(item, { listeners, attributes, isDragging })}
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
  onDataChange,
}: SharedTableProps<T>) {
  const [view, setView] = useState<'list' | 'kanban' | 'card'>(kanbanConfig ? 'list' : (renderCard ? 'card' : 'list'));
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
          if (col.type === "date") {
            const filterVal = selected[0];
            const filterType = selected[1] || "on";
            if (!filterVal) return true;
            const rowDate = row[col.key];
            if (!(rowDate instanceof Date)) return true;
            const filterDate = new Date(filterVal);
            if (filterType === "on") return rowDate.toDateString() === filterDate.toDateString();
            if (filterType === "before") return rowDate < filterDate;
            if (filterType === "after") return rowDate > filterDate;
            return true;
          }
          if (col.type === "enum" && col.options) return selected.includes(String(row[col.key]?.title || row[col.key]));
          if (col.type === "status") return selected.includes(String(row[col.key]));
          return selected.includes(String(row[col.key]));
        });
      });
    }
    return filtered;
  }, [data, search, columns, filters, filterableColumns]);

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

  const totalRows = typeof total === "number" ? total : sortedData.length;
  const pageCount = Math.ceil(totalRows / internalPageSize);
  const pagedData = sortedData.slice((internalPage - 1) * internalPageSize, internalPage * internalPageSize);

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

  const selectedRows = useMemo(() => data.filter(row => selected.includes(row.id)), [data, selected]);

  useEffect(() => {
    if (onSelectionChange) onSelectionChange(selectedRows);
  }, [selected, selectedRows, onSelectionChange]);

  const viewModes = kanbanConfig ? ['list', 'kanban'] : (renderCard ? ['list', 'card'] : ['list']);
  const viewIcons: Record<string, React.ReactNode> = {
    list: <List className="w-5 h-5" />,
    kanban: <LayoutDashboard className="w-5 h-5" />,
    card: <LayoutGrid className="w-5 h-5" />,
  };
  function handleToggleView() {
    if (viewModes.length === 1) return;
    setView(v => {
      const idx = viewModes.indexOf(v);
      return viewModes[(idx + 1) % viewModes.length] as typeof view;
    });
  }

  const filterable = !!filterableColumns && Array.isArray(filterableColumns) && filterableColumns.length > 0;
  const isFilterActive = Object.values(filters).some(arr => arr && arr.length > 0 && arr[0] !== "all");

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
          {viewModes.length > 1 && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="w-8 h-8" onClick={handleToggleView}>
                  {viewIcons[view]}
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                {view === 'list' ? (viewModes.includes('kanban') ? "Kanban view" : "Card view") : "List view"}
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

  function renderKanban() {
    if (!kanbanConfig || !renderKanbanCard) return null;

    const grouped = sortedData.reduce((acc, row) => {
      const groupKey = String(row[kanbanConfig.groupBy]);
      if (!acc[groupKey]) acc[groupKey] = [];
      acc[groupKey].push(row);
      return acc;
    }, {} as Record<string, T[]>);

    const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

    function handleDragEnd(event: DragEndEvent) {
      const { active, over } = event;
      if (!over || active.id === over.id) return;

      const fromCol = findCardColumn(active.id as string, grouped);
      const toCol = findCardColumn(over.id as string, grouped);

      if (!fromCol || !toCol) return;

      if (fromCol === toCol) {
        const oldIndex = grouped[fromCol].findIndex(item => item.id === active.id);
        const newIndex = grouped[toCol].findIndex(item => item.id === over.id);
        const reordered = arrayMove(grouped[fromCol], oldIndex, newIndex);
        const newData = data.map(item => reordered.find(r => r.id === item.id) || item);
        if (onDataChange) onDataChange(newData);
      } else {
        const newData = data.map(item =>
          item.id === active.id ? { ...item, [kanbanConfig.groupBy]: toCol } : item
        );
        if (onDataChange) onDataChange(newData);
      }
    }

    return (
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <div className="flex gap-4 overflow-x-auto pb-4 flex-1">
          {kanbanConfig.groupOrder.map(col => (
            <div key={col} className="w-80 flex-shrink-0 bg-gray-100 rounded-lg flex flex-col min-h-[120px]">
              <h3 className="font-semibold p-3 border-b text-sm text-gray-500">{col} {grouped[col]?.length || 0} OF {grouped[col]?.length || 0}</h3>
              <SortableContext items={(grouped[col] || []).map(i => i.id)} strategy={verticalListSortingStrategy}>
                <div className="p-2 space-y-2 overflow-y-auto flex-1 min-h-[60px]">
                  {(grouped[col] || []).map(item => (
                    <SortableKanbanCard key={item.id} item={item} renderKanbanCard={renderKanbanCard} />
                  ))}
                </div>
              </SortableContext>
            </div>
          ))}
        </div>
      </DndContext>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="mb-4">{topBar}</div>
      <div className={`overflow-hidden transition-all duration-300 ${filterPanelOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
        {/* Filter Panel Content Here */}
      </div>
      <div className="flex-1 overflow-y-auto">
        {view === 'kanban' ? renderKanban() :
         view === 'card' && renderCard ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {pagedData.map(row => (
              <div key={row.id} className="border rounded-lg p-4 bg-white hover:shadow cursor-pointer" onClick={() => onRowClick && onRowClick(row)}>
                {renderCard(row)}
              </div>
            ))}
          </div>
        ) : (
          <div className="w-full overflow-x-auto border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead><Checkbox checked={allSelected} onCheckedChange={handleSelectAll} /></TableHead>
                  {columns.map(col => visibleColumns[String(col.accessorKey)] && (
                    <TableHead key={String(col.accessorKey)} onClick={() => col.accessorKey !== 'actions' && setSortConfig(prev => ({ key: col.accessorKey, direction: prev.key === col.accessorKey && prev.direction === 'asc' ? 'desc' : 'asc' }))} className="cursor-pointer">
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
        )}
      </div>
      {view !== 'kanban' && (
        <div className="flex items-center justify-between mt-4 text-sm">
          <div>Rows per page: <select value={internalPageSize} onChange={e => setInternalPageSize(Number(e.target.value))} className="ml-2 border rounded-md px-2 py-1"><option value={10}>10</option><option value={25}>25</option><option value={50}>50</option></select></div>
          <div>{`${(internalPage - 1) * internalPageSize + 1}-${Math.min(internalPage * internalPageSize, totalRows)} of ${totalRows}`}</div>
          <div className="flex items-center gap-2"><Button variant="ghost" size="sm" onClick={() => setInternalPage(p => p - 1)} disabled={internalPage === 1}>&lt;</Button><span>Page {internalPage} of {pageCount}</span><Button variant="ghost" size="sm" onClick={() => setInternalPage(p => p + 1)} disabled={internalPage === pageCount}>&gt;</Button></div>
        </div>
      )}
    </div>
  );
}