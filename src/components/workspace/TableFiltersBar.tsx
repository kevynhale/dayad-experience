import React from "react";
import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";

// Filter operators by type
const OPERATORS = {
  string: [
    { value: "is", label: "is" },
    { value: "is_not", label: "is not" },
    { value: "contains", label: "contains" },
    { value: "has_value", label: "has any value" },
  ],
  number: [
    { value: "is", label: "is equal to" },
    { value: "between", label: "is between" },
    { value: "gt", label: "is greater than" },
    { value: "lt", label: "is less than" },
    { value: "has_value", label: "has any value" },
  ],
  enum: [
    { value: "is", label: "is" },
    { value: "is_not", label: "is not" },
    { value: "has_value", label: "has any value" },
  ],
  date: [
    { value: "is", label: "is" },
    { value: "before", label: "is before" },
    { value: "after", label: "is after" },
    { value: "between", label: "is between" },
    { value: "has_value", label: "has any value" },
  ],
};

function getOperatorLabel(type: string, op: string) {
  const ops = OPERATORS[type] || [];
  return ops.find(o => o.value === op)?.label || op;
}

function getDefaultOperator(type: string) {
  if (type === "number" || type === "date") return "is";
  if (type === "enum") return "is";
  return "contains";
}

export function TableFiltersBar({
  filters,
  setFilters,
  filterableColumns,
}: {
  filters: any[];
  setFilters: (filters: any[]) => void;
  filterableColumns: { key: string; label: string; type?: string; options?: string[] }[];
}) {
  // State for popover
  const [addOpen, setAddOpen] = React.useState(false);
  const [step, setStep] = React.useState<"column" | "value">("column");
  const [selectedCol, setSelectedCol] = React.useState<string | null>(null);
  const [operator, setOperator] = React.useState<string>("");
  const [value, setValue] = React.useState<any>("");
  const [value2, setValue2] = React.useState<any>("");

  // Only allow columns not already filtered
  const availableColumns = filterableColumns.filter(
    col => !filters.some(f => f.key === col.key)
  );

  // Reset popover state when closed
  function resetPopover() {
    setStep("column");
    setSelectedCol(null);
    setOperator("");
    setValue("");
    setValue2("");
  }

  // Handle add filter
  function handleApply() {
    if (!selectedCol) return;
    const col = filterableColumns.find(c => c.key === selectedCol);
    if (!col) return;
    let filterValue: any = value;
    if (col.type === "number" && operator === "between") {
      filterValue = [value, value2];
    }
    if (col.type === "date" && operator === "between") {
      filterValue = [value, value2];
    }
    setFilters([
      ...filters,
      {
        key: col.key,
        label: col.label,
        type: col.type,
        operator,
        value: filterValue,
      },
    ]);
    setAddOpen(false);
    resetPopover();
  }

  // Remove filter
  function handleRemove(key: string) {
    setFilters(filters.filter(f => f.key !== key));
  }

  // Render filter chip
  function renderChip(f: any) {
    let desc = "";
    if (f.type === "number" && f.operator === "between") {
      desc = `${getOperatorLabel(f.type, f.operator)} ${f.value[0]} and ${f.value[1]}`;
    } else if (f.type === "date" && f.operator === "between") {
      desc = `${getOperatorLabel(f.type, f.operator)} ${f.value[0]} and ${f.value[1]}`;
    } else if (f.operator === "has_value") {
      desc = "has any value";
    } else if (f.type === "enum" && Array.isArray(f.value)) {
      desc = `${getOperatorLabel(f.type, f.operator)} ${f.value.join(", ")}`;
    } else {
      desc = `${getOperatorLabel(f.type, f.operator)} ${f.value}`;
    }
    return (
      <span
        key={f.key}
        className="inline-flex items-center bg-gray-100 border border-gray-200 rounded-full px-3 py-1 text-sm font-medium mr-2 mb-2"
        style={{
          verticalAlign: "middle",
          alignItems: "center",
          height: 32,
          lineHeight: "32px",
        }}
      >
        <span className="font-semibold">{f.label}</span>
        <span className="mx-1">{desc}</span>
        <button className="ml-1 text-gray-400 hover:text-black" onClick={() => handleRemove(f.key)} style={{ display: "flex", alignItems: "center" }}>
          <X className="w-4 h-4" />
        </button>
      </span>
    );
  }

  // Render value input for filter
  function renderValueInput(col: any) {
    if (!col) return null;
    if (col.type === "number") {
      if (operator === "between") {
        return (
          <div className="flex items-center gap-2">
            <Input
              type="number"
              placeholder="Min"
              value={value}
              onChange={e => setValue(e.target.value)}
              className="w-24"
            />
            <span>and</span>
            <Input
              type="number"
              placeholder="Max"
              value={value2}
              onChange={e => setValue2(e.target.value)}
              className="w-24"
            />
          </div>
        );
      }
      return (
        <Input
          type="number"
          placeholder="Value"
          value={value}
          onChange={e => setValue(e.target.value)}
          className="w-32"
        />
      );
    }
    if (col.type === "date") {
      if (operator === "between") {
        return (
          <div className="flex items-center gap-2">
            <Input
              type="date"
              value={value}
              onChange={e => setValue(e.target.value)}
              className="w-36"
            />
            <span>and</span>
            <Input
              type="date"
              value={value2}
              onChange={e => setValue2(e.target.value)}
              className="w-36"
            />
          </div>
        );
      }
      return (
        <Input
          type="date"
          value={value}
          onChange={e => setValue(e.target.value)}
          className="w-40"
        />
      );
    }
    if (col.type === "enum" && Array.isArray(col.options)) {
      return (
        <Select value={value} onValueChange={setValue}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Select value" />
          </SelectTrigger>
          <SelectContent>
            {col.options.map(opt => (
              <SelectItem key={opt} value={opt}>{opt}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      );
    }
    // string
    return (
      <Input
        placeholder="Value"
        value={value}
        onChange={e => setValue(e.target.value)}
        className="w-40"
      />
    );
  }

  // Render filter builder popover
  function renderPopover() {
    if (step === "column") {
      return (
        <PopoverContent align="start" className="p-0 w-56">
          <div className="py-2">
            {availableColumns.map(col => (
              <button
                key={col.key}
                className="w-full text-left px-4 py-2 text-base hover:bg-gray-100"
                onClick={() => {
                  setSelectedCol(col.key);
                  setOperator(getDefaultOperator(col.type || "string"));
                  setStep("value");
                }}
              >
                {col.label}
              </button>
            ))}
          </div>
        </PopoverContent>
      );
    }
    // Value step
    const col = filterableColumns.find(c => c.key === selectedCol);
    const ops = OPERATORS[col?.type || "string"] || [];
    return (
      <PopoverContent align="start" className="p-0 w-[340px]">
        <div className="p-4">
          <div className="mb-3">
            <div className="font-semibold text-base mb-2">{col?.label}</div>
            <div className="flex flex-col gap-2">
              {ops.map(op => (
                <label key={op.value} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="operator"
                    value={op.value}
                    checked={operator === op.value}
                    onChange={() => {
                      setOperator(op.value);
                      setValue("");
                      setValue2("");
                    }}
                  />
                  <span className="text-base">{op.label}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="mb-4">{renderValueInput(col)}</div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => { setAddOpen(false); resetPopover(); }}>Cancel</Button>
            <Button
              onClick={handleApply}
              disabled={
                !selectedCol ||
                !operator ||
                (operator !== "has_value" &&
                  ((col?.type === "number" || col?.type === "date") && operator === "between"
                    ? !value || !value2
                    : !value))
              }
            >
              Apply Filter
            </Button>
          </div>
        </div>
      </PopoverContent>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2" style={{ minHeight: 40 }}>
      {filters.map(renderChip)}
      {availableColumns.length > 0 && (
        <Popover open={addOpen} onOpenChange={v => { setAddOpen(v); if (!v) resetPopover(); }}>
          <PopoverTrigger asChild>
            <button
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-gray-300 bg-white text-black font-bold text-xl hover:bg-gray-100 transition"
              aria-label="Add filter"
              type="button"
              style={{ borderRadius: 8 }}
            >
              <Plus className="w-5 h-5" />
            </button>
          </PopoverTrigger>
          {renderPopover()}
        </Popover>
      )}
    </div>
  );
}