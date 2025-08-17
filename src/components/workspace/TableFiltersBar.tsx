import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Input } from '@/components/ui/input';
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from '@/components/ui/select';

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

  const selectedColumn = filterableColumns.find(c => c.key === selectedColumnKey);
  const availableOperators = selectedColumn ? OPERATORS[selectedColumn.type] || OPERATORS.string : [];

  const handleAddFilter = () => {
    if (!selectedColumn || !selectedOperator) return;
    
    // Remove existing filter for the same key before adding a new one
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

  return (
    <div className="flex items-center flex-wrap gap-2">
      {filters.map(f => (
        <div key={f.key} className="flex items-center bg-gray-100 rounded-full px-3 py-1 text-sm">
          <span className="font-medium mr-1">{f.label}</span>
          <span className="text-gray-600">{getOperatorLabel(f.type, f.operator)}</span>
          {f.value && <span className="font-medium ml-1">{Array.isArray(f.value) ? f.value.join(' & ') : f.value}</span>}
          <button onClick={() => handleRemoveFilter(f.key)} className="ml-2 text-gray-400 hover:text-black"><X className="w-3 h-3" /></button>
        </div>
      ))}
      <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline" size="sm" className="rounded-full">
            <Plus className="w-4 h-4 mr-1" />
            Add filter
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80 p-4 space-y-3">
          <Select value={selectedColumnKey || ''} onValueChange={key => { setSelectedColumnKey(key); setSelectedOperator(null); setValue(''); }}>
            <SelectTrigger><SelectValue placeholder="Select a property" /></SelectTrigger>
            <SelectContent>
              {filterableColumns.map(col => <SelectItem key={col.key} value={col.key}>{col.label}</SelectItem>)}
            </SelectContent>
          </Select>
          {selectedColumn && (
            <Select value={selectedOperator || ''} onValueChange={setSelectedOperator}>
              <SelectTrigger><SelectValue placeholder="Select an operator" /></SelectTrigger>
              <SelectContent>
                {availableOperators.map(op => <SelectItem key={op} value={op}>{getOperatorLabel(selectedColumn.type, op)}</SelectItem>)}
              </SelectContent>
            </Select>
          )}
          {renderValueInput()}
          <Button onClick={handleAddFilter} className="w-full" disabled={!selectedColumn || !selectedOperator}>Apply</Button>
        </PopoverContent>
      </Popover>
    </div>
  );
}