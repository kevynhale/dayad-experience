import React, { useState } from 'react';
import { Plus, X, Search, Users, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';

// Type definitions
type FilterableColumn = {
  key: string;
  label: string;
  type: 'string' | 'number' | 'enum' | 'date' | 'status';
  options?: string[];
};

type FilterChip = {
  key: string;
  label: string;
  type: FilterableColumn['type'];
  operator: string;
  value: any;
};

type TableFiltersBarProps = {
  filters: FilterChip[];
  setFilters: (filters: FilterChip[]) => void;
  filterableColumns: FilterableColumn[];
  showSaveCohort?: boolean;
  showSaveFilters?: boolean;
};

const OPERATORS: Record<string, string[]> = {
  string: ['is', 'is_not', 'contains', 'has_value'],
  number: ['is', 'gt', 'lt', 'between', 'has_value'],
  date: ['on', 'before', 'after', 'between', 'has_value'],
  enum: ['is', 'is_not', 'has_value'],
  status: ['is', 'is_not', 'has_value'],
};

function getOperatorLabel(type: string, operator: string) {
  const labels: Record<string, string> = {
    is: 'is',
    is_not: 'is not',
    contains: 'contains',
    gt: '>',
    lt: '<',
    between: 'is between',
    on: 'is on',
    before: 'is before',
    after: 'is after',
    has_value: 'has any value',
  };
  return labels[operator] || operator;
}

export function TableFiltersBar({
  filters,
  setFilters,
  filterableColumns,
  showSaveCohort = false,
  showSaveFilters = false,
}: TableFiltersBarProps) {
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [selectedColumnKey, setSelectedColumnKey] = useState<string | null>(null);
  const [selectedOperator, setSelectedOperator] = useState<string | null>(null);
  const [value, setValue] = useState<any>('');
  const [value2, setValue2] = useState<any>(''); // For 'between' operator
  const [optionSearch, setOptionSearch] = useState('');

  // Only show columns that are not already filtered
  const availableColumns = filterableColumns.filter(
    c => !filters.some(f => f.key === c.key)
  );
  const selectedColumn = filterableColumns.find(c => c.key === selectedColumnKey);
  const availableOperators = selectedColumn ? OPERATORS[selectedColumn.type] || OPERATORS.string : [];

  const handleAddFilter = () => {
    if (!selectedColumn || !selectedOperator) return;
    const otherFilters = filters.filter(f => f.key !== selectedColumn.key);

    if (selectedOperator === 'has_value') {
      const newFilter: FilterChip = {
        key: selectedColumn.key,
        label: selectedColumn.label,
        type: selectedColumn.type,
        operator: selectedOperator,
        value: null,
      };
      setFilters([...otherFilters, newFilter]);
    } else {
      let filterValue = selectedOperator === 'between' ? [value, value2] : value;
      if (
        selectedColumn.options &&
        (selectedColumn.type === 'enum' || selectedColumn.type === 'string' || selectedColumn.type === 'status') &&
        (selectedOperator === 'is' || selectedOperator === 'is_not')
      ) {
        filterValue = Array.isArray(filterValue) ? filterValue.filter(Boolean) : [];
        if (!filterValue.length) return;
      } else if (!filterValue || (Array.isArray(filterValue) && (!filterValue[0] || !filterValue[1]))) {
        return;
      }
      const newFilter: FilterChip = {
        key: selectedColumn.key,
        label: selectedColumn.label,
        type: selectedColumn.type,
        operator: selectedOperator,
        value: filterValue,
      };
      setFilters([...otherFilters, newFilter]);
    }
    setSelectedColumnKey(null);
    setSelectedOperator(null);
    setValue('');
    setValue2('');
    setOptionSearch('');
    setPopoverOpen(false);
  };

  const handleRemoveFilter = (keyToRemove: string) => {
    setFilters(filters.filter(f => f.key !== keyToRemove));
  };

  function renderValueInput() {
    if (!selectedColumn || !selectedOperator || selectedOperator === 'has_value') return null;

    if (
      selectedColumn.options &&
      (selectedColumn.type === 'enum' || selectedColumn.type === 'string' || selectedColumn.type === 'status') &&
      (selectedOperator === 'is' || selectedOperator === 'is_not')
    ) {
      const options = selectedColumn.options;
      const filteredOptions = options.length > 5
        ? options.filter(opt => opt.toLowerCase().includes(optionSearch.toLowerCase()))
        : options;
      const checkedValues = Array.isArray(value) ? value : [];

      return (
        <div>
          {options.length > 5 && (
            <div className="relative mb-2">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search..."
                className="pl-8"
                value={optionSearch}
                onChange={e => setOptionSearch(e.target.value)}
              />
            </div>
          )}
          <div className="max-h-40 overflow-y-auto space-y-1">
            {filteredOptions.map(opt => (
              <div key={opt} className="flex items-center space-x-2">
                <Checkbox
                  id={`opt-${opt}`}
                  checked={checkedValues.includes(opt)}
                  onCheckedChange={checked => {
                    let newValues = Array.isArray(value) ? [...value] : [];
                    if (checked) {
                      newValues.push(opt);
                    } else {
                      newValues = newValues.filter((v: string) => v !== opt);
                    }
                    setValue(newValues);
                  }}
                />
                <label htmlFor={`opt-${opt}`}>{opt}</label>
              </div>
            ))}
            {filteredOptions.length === 0 && (
              <div className="text-gray-400 text-sm px-2 py-1">No results</div>
            )}
          </div>
        </div>
      );
    }

    if (selectedOperator === 'between') {
      return (
        <div className="flex items-center gap-2">
          <Input
            type={selectedColumn.type === 'date' ? 'date' : 'number'}
            value={value}
            onChange={e => setValue(e.target.value)}
          />
          <span>and</span>
          <Input
            type={selectedColumn.type === 'date' ? 'date' : 'number'}
            value={value2}
            onChange={e => setValue2(e.target.value)}
          />
        </div>
      );
    }

    if (selectedColumn.type === 'date') {
      return <Input type="date" value={value} onChange={e => setValue(e.target.value)} />;
    }

    return <Input value={value} onChange={e => setValue(e.target.value)} />;
  }

  const chipBaseClasses =
    "flex items-center gap-1 border border-gray-300 bg-white px-3 py-1 text-sm font-medium shadow-sm transition-colors";
  const chipRemoveBtnClasses =
    "ml-1 p-0.5 rounded-full hover:bg-gray-200 transition-colors";

  function renderOperatorToggle() {
    if (!selectedColumn) return null;
    if (
      selectedColumn.type === 'string' ||
      selectedColumn.type === 'enum' ||
      selectedColumn.type === 'status'
    ) {
      return (
        <div className="flex gap-2 mb-2">
          <Button
            variant={selectedOperator === 'is' ? 'secondary' : 'outline'}
            size="sm"
            className="rounded px-3 py-1"
            onClick={() => setSelectedOperator('is')}
          >
            is
          </Button>
          <Button
            variant={selectedOperator === 'is_not' ? 'secondary' : 'outline'}
            size="sm"
            className="rounded px-3 py-1"
            onClick={() => setSelectedOperator('is_not')}
          >
            is not
          </Button>
        </div>
      );
    }
    return null;
  }

  function handleSaveCohort() {
    alert("Filters saved as a cohort!");
  }
  function handleSaveFilters() {
    alert("Filters saved!");
  }

  return (
    <div className="flex items-center flex-wrap gap-2 px-3 py-2 rounded-md bg-gray-100" style={{ marginLeft: 0 }}>
      {filters.map(f => (
        <div
          key={f.key}
          className={chipBaseClasses}
          style={{
            borderWidth: 1,
            borderColor: "#d1d5db",
            background: "#fff",
            fontWeight: 500,
            fontSize: 14,
            minHeight: 32,
            borderRadius: 8,
            marginRight: 4,
            marginBottom: 4,
          }}
        >
          <span className="font-medium">{f.label}</span>
          <span className="text-gray-600">{getOperatorLabel(f.type, f.operator)}</span>
          {f.value && (
            <span className="font-medium ml-1">
              {Array.isArray(f.value) ? f.value.join(', ') : f.value}
            </span>
          )}
          <button
            onClick={() => handleRemoveFilter(f.key)}
            className={chipRemoveBtnClasses}
            style={{ marginLeft: 6 }}
            aria-label="Remove filter"
            type="button"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      ))}
      {availableColumns.length > 0 && (
        <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="w-8 h-8 border border-gray-300 bg-white text-gray-700 hover:bg-gray-100"
              style={{
                fontWeight: 500,
                fontSize: 18,
                minWidth: 32,
                minHeight: 32,
                borderRadius: 8,
                marginRight: 4,
                marginBottom: 4,
                boxShadow: "0 1px 4px 0 rgba(60,60,60,0.04)",
                alignSelf: "flex-start",
              }}
              aria-label="Add filter"
              type="button"
            >
              <Plus className="w-4 h-4" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80 p-0" align="start" style={{ marginLeft: 0 }}>
            {!selectedColumn ? (
              <div className="p-1">
                {availableColumns.length === 0 ? (
                  <div className="px-3 py-2 text-gray-400">No more filters available</div>
                ) : (
                  availableColumns.map(col => (
                    <button
                      key={col.key}
                      className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded"
                      onClick={() => {
                        setSelectedColumnKey(col.key);
                        if (
                          col.type === 'string' ||
                          col.type === 'enum' ||
                          col.type === 'status'
                        ) {
                          setSelectedOperator('is');
                        } else {
                          setSelectedOperator('');
                        }
                      }}
                    >
                      {col.label}
                    </button>
                  ))
                )}
              </div>
            ) : (
              <div className="p-4 space-y-3">
                <div className="font-medium">{selectedColumn.label}</div>
                {renderOperatorToggle()}
                {!(selectedColumn.type === 'string' || selectedColumn.type === 'enum' || selectedColumn.type === 'status') && (
                  <div>
                    <select
                      className="w-full border border-gray-300 rounded px-2 py-2 text-sm bg-white text-gray-900 mb-2"
                      value={selectedOperator || ''}
                      onChange={e => setSelectedOperator(e.target.value)}
                    >
                      <option value="" disabled>Select an operator</option>
                      {availableOperators.map(op => (
                        <option key={op} value={op}>{getOperatorLabel(selectedColumn.type, op)}</option>
                      ))}
                    </select>
                  </div>
                )}
                {renderValueInput()}
                <Button onClick={handleAddFilter} className="w-full mt-2" disabled={!selectedColumn || !selectedOperator}>Apply</Button>
              </div>
            )}
          </PopoverContent>
        </Popover>
      )}
      <div className="flex-1" />
      {filters.length > 0 && (
        <TooltipProvider>
          {showSaveFilters && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="ml-1"
                  aria-label="Save filters"
                  onClick={handleSaveFilters}
                >
                  <Save className="w-5 h-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Save filters</TooltipContent>
            </Tooltip>
          )}
          {showSaveCohort && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="ml-1"
                  aria-label="Save as cohort"
                  onClick={handleSaveCohort}
                >
                  <Users className="w-5 h-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Save as cohort</TooltipContent>
            </Tooltip>
          )}
        </TooltipProvider>
      )}
    </div>
  );
}