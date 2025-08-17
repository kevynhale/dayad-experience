import React, { useState } from 'react';
import { Plus, X, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Input } from '@/components/ui/input';
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';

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
};

// Operator definitions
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

// Main Component
export function TableFiltersBar({ filters, setFilters, filterableColumns }: TableFiltersBarProps) {
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [selectedColumnKey, setSelectedColumnKey] = useState<string | null>(null);
  const [selectedOperator, setSelectedOperator] = useState<string | null>(null);
  const [value, setValue] = useState<any>('');
  const [value2, setValue2] = useState<any>(''); // For 'between' operator
  const [stringSearch, setStringSearch] = useState('');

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
      const filterValue = selectedOperator === 'between' ? [value, value2] : value;
      if (!filterValue || (Array.isArray(filterValue) && (!filterValue[0] || !filterValue[1]))) return;
      const newFilter: FilterChip = {
        key: selectedColumn.key,
        label: selectedColumn.label,
        type: selectedColumn.type,
        operator: selectedOperator,
        value: filterValue,
      };
      setFilters([...otherFilters, newFilter]);
    }
    // Reset form
    setSelectedColumnKey(null);
    setSelectedOperator(null);
    setValue('');
    setValue2('');
    setPopoverOpen(false);
  };

  const handleRemoveFilter = (keyToRemove: string) => {
    setFilters(filters.filter(f => f.key !== keyToRemove));
  };

  const renderValueInput = () => {
    if (!selectedColumn || !selectedOperator || selectedOperator === 'has_value') return null;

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

    if (selectedColumn.type === 'string' && selectedColumn.options) {
      const filteredOptions = selectedColumn.options.filter(opt => opt.toLowerCase().includes(stringSearch.toLowerCase()));
      return (
        <div className="space-y-2">
          <div className="relative">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input placeholder="Search..." className="pl-8" value={stringSearch} onChange={e => setStringSearch(e.target.value)} />
          </div>
          <div className="max-h-40 overflow-y-auto space-y-1">
            {filteredOptions.map(opt => (
              <div key={opt} className="flex items-center space-x-2">
                <Checkbox
                  id={`opt-${opt}`}
                  checked={Array.isArray(value) && value.includes(opt)}
                  onCheckedChange={checked => {
                    const currentValues = Array.isArray(value) ? value : [];
                    if (checked) {
                      setValue([...currentValues, opt]);
                    } else {
                      setValue(currentValues.filter((v: string) => v !== opt));
                    }
                  }}
                />
                <label htmlFor={`opt-${opt}`}>{opt}</label>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (selectedColumn.type === 'enum' || selectedColumn.type === 'status') {
      return (
        <Select value={value} onValueChange={setValue}>
          <SelectTrigger><SelectValue placeholder="Select a value" /></SelectTrigger>
          <SelectContent>
            {selectedColumn.options?.map(opt => <SelectItem key={opt} value={opt}>{opt}</SelectItem>)}
          </SelectContent>
        </Select>
      );
    }

    if (selectedColumn.type === 'date') {
      return <Input type="date" value={value} onChange={e => setValue(e.target.value)} />;
    }

    return <Input value={value} onChange={e => setValue(e.target.value)} />;
  };

  // --- Styling for filter chips to match the "+" chip ---
  const chipBaseClasses =
    "flex items-center gap-1 rounded-full border border-gray-300 bg-white px-3 py-1 text-sm font-medium shadow-sm transition-colors mr-1 mb-1";
  const chipRemoveBtnClasses =
    "ml-1 p-0.5 rounded-full hover:bg-gray-200 transition-colors";

  return (
    <div className="flex items-center flex-wrap gap-2">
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
            marginRight: 6,
            marginBottom: 6,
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
      <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="w-8 h-8 rounded-full border border-gray-300 bg-white text-gray-700 hover:bg-gray-100"
            style={{
              fontWeight: 500,
              fontSize: 18,
              minWidth: 32,
              minHeight: 32,
              marginRight: 6,
              marginBottom: 6,
              boxShadow: "0 1px 4px 0 rgba(60,60,60,0.04)",
            }}
            aria-label="Add filter"
            type="button"
          >
            <Plus className="w-4 h-4" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80 p-0">
          {!selectedColumn ? (
            <div className="p-1">
              {availableColumns.length === 0 ? (
                <div className="px-3 py-2 text-gray-400">No more filters available</div>
              ) : (
                availableColumns.map(col => (
                  <button
                    key={col.key}
                    className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded"
                    onClick={() => setSelectedColumnKey(col.key)}
                  >
                    {col.label}
                  </button>
                ))
              )}
            </div>
          ) : (
            <div className="p-4 space-y-3">
              <div className="font-medium">{selectedColumn.label}</div>
              <Select value={selectedOperator || ''} onValueChange={setSelectedOperator}>
                <SelectTrigger><SelectValue placeholder="Select an operator" /></SelectTrigger>
                <SelectContent>
                  {availableOperators.map(op => <SelectItem key={op} value={op}>{getOperatorLabel(selectedColumn.type, op)}</SelectItem>)}
                </SelectContent>
              </Select>
              {renderValueInput()}
              <Button onClick={handleAddFilter} className="w-full" disabled={!selectedColumn || !selectedOperator}>Apply</Button>
            </div>
          )}
        </PopoverContent>
      </Popover>
    </div>
  );
}