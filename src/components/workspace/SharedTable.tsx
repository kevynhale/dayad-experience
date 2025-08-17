// ...other imports...
import { Checkbox } from '@/components/ui/checkbox';
// ...rest of the file...

// In the TableHead for select all:
<Checkbox
  checked={allSelected}
  indeterminate={someSelected ? true : undefined}
  onCheckedChange={handleSelectAll}
  aria-label="Select all"
/>

// In the TableCell for row selection:
<Checkbox
  checked={selected.includes(row.id)}
  onCheckedChange={() => toggleSelect(row.id)}
  aria-label={`Select row`}
  onClick={e => e.stopPropagation()}
/>