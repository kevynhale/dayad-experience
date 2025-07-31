import React from "react";
import { SquareCheckbox } from "@/components/SquareCheckbox";
import { Button } from "@/components/ui/button";
import { X, GripVertical, Lock } from "lucide-react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

type ColumnKey = "name" | "email" | "status" | "role" | "userGroups" | "capabilities" | "extension";

const COLUMNS: { key: ColumnKey; label: string; locked?: boolean }[] = [
  { key: "name", label: "Name", locked: true },
  { key: "email", label: "Email" },
  { key: "status", label: "Status" },
  { key: "role", label: "Role" },
  { key: "userGroups", label: "User groups" },
  { key: "capabilities", label: "Capabilities" },
  { key: "extension", label: "Primary extension" },
];

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  visible: Record<ColumnKey, boolean>;
  onToggle: (key: ColumnKey) => void;
  onReset: () => void;
  density: "comfortable" | "compact";
  onDensityChange: (d: "comfortable" | "compact") => void;
  columnOrder: ColumnKey[];
  onColumnOrderChange: (order: ColumnKey[]) => void;
};

function SortableColumnRow({
  col,
  visible,
  onToggle,
  disabled,
  listeners,
  attributes,
  isDragging,
  style,
}: {
  col: { key: ColumnKey; label: string; locked?: boolean };
  visible: boolean;
  onToggle: (key: ColumnKey) => void;
  disabled: boolean;
  listeners?: any;
  attributes?: any;
  isDragging?: boolean;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={[
        "flex items-center gap-2 py-1 bg-white",
        isDragging ? "z-20 shadow-lg rounded" : "",
      ].join(" ")}
      style={style}
      {...attributes}
      {...listeners}
    >
      <span
        className={[
          "flex items-center justify-center cursor-grab",
          disabled ? "opacity-40 cursor-not-allowed" : "",
        ].join(" ")}
        tabIndex={-1}
        aria-label="Drag handle"
      >
        <GripVertical className="w-4 h-4 text-gray-400" />
      </span>
      {col.locked ? (
        <span className="flex items-center gap-1 text-sm font-medium text-gray-900">
          {col.label}
          <Lock className="w-3 h-3 ml-1 text-gray-400" />
        </span>
      ) : (
        <>
          <span className="text-sm text-gray-900 flex-1">{col.label}</span>
          <SquareCheckbox
            checked={visible}
            onCheckedChange={() => onToggle(col.key)}
            aria-label={`Show ${col.label}`}
            className="w-4 h-4"
            iconClassName="w-3 h-3"
          />
        </>
      )}
    </div>
  );
}

function SortableColumnList({
  columns,
  visible,
  onToggle,
  onOrderChange,
}: {
  columns: { key: ColumnKey; label: string; locked?: boolean }[];
  visible: Record<ColumnKey, boolean>;
  onToggle: (key: ColumnKey) => void;
  onOrderChange: (order: ColumnKey[]) => void;
}) {
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  // Only non-locked columns are sortable
  const locked = columns.filter((c) => c.locked);
  const sortable = columns.filter((c) => !c.locked);

  // dnd-kit requires ids to be string
  const sortableIds = sortable.map((c) => c.key);

  function SortableItem({ col }: { col: { key: ColumnKey; label: string; locked?: boolean } }) {
    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
      id: col.key,
      disabled: !!col.locked,
    });
    const style: React.CSSProperties = {
      transform: CSS.Transform.toString(transform),
      transition,
      opacity: isDragging ? 0.7 : 1,
      background: isDragging ? "#f3f4f6" : undefined,
    };
    return (
      <div ref={setNodeRef}>
        <SortableColumnRow
          col={col}
          visible={visible[col.key]}
          onToggle={onToggle}
          disabled={!!col.locked}
          listeners={listeners}
          attributes={attributes}
          isDragging={isDragging}
          style={style}
        />
      </div>
    );
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={event => {
        const { active, over } = event;
        if (active.id !== over?.id && over) {
          const oldIndex = sortableIds.indexOf(active.id as ColumnKey);
          const newIndex = sortableIds.indexOf(over.id as ColumnKey);
          const newOrder = arrayMove(sortableIds, oldIndex, newIndex);
          // Merge locked + newOrder
          onOrderChange([...locked.map(c => c.key), ...newOrder]);
        }
      }}
    >
      {/* Locked columns */}
      {locked.map(col => (
        <SortableColumnRow
          key={col.key}
          col={col}
          visible={visible[col.key]}
          onToggle={onToggle}
          disabled={true}
        />
      ))}
      {/* Sortable columns */}
      <SortableContext items={sortableIds} strategy={verticalListSortingStrategy}>
        {sortable.map(col => (
          <SortableItem key={col.key} col={col} />
        ))}
      </SortableContext>
    </DndContext>
  );
}

export function ColumnSettingsPanel({
  open,
  onOpenChange,
  visible,
  onToggle,
  onReset,
  density,
  onDensityChange,
  columnOrder,
  onColumnOrderChange,
}: Props) {
  // Always render the panel for animation, but slide it out when closed
  // The order of columns is determined by columnOrder
  const orderedColumns = columnOrder.map(key => COLUMNS.find(c => c.key === key)!).filter(Boolean);

  return (
    <div
      className={[
        "h-full bg-white shadow-lg border-l border-gray-200 flex flex-col relative",
        "transition-transform duration-300 ease-in-out",
        open ? "translate-x-0" : "translate-x-full",
      ].join(" ")}
      style={{
        width: 340,
        minWidth: 340,
        maxWidth: 340,
        willChange: "transform",
        pointerEvents: open ? "auto" : "none",
      }}
      aria-hidden={!open}
    >
      <button
        className="absolute top-4 right-4 text-gray-500 hover:text-black z-10"
        onClick={() => onOpenChange(false)}
        aria-label="Close"
        type="button"
      >
        <X className="w-5 h-5" />
      </button>
      <div className="px-6 py-6 flex-1 overflow-y-auto">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-semibold">Modify table</h2>
        </div>
        <div className="mt-6">
          <div className="mb-5">
            <div className="text-xs font-semibold text-gray-600 mb-2">Display density</div>
            <div className="flex gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="density"
                  checked={density === "comfortable"}
                  onChange={() => onDensityChange("comfortable")}
                  className="accent-blue-600"
                />
                <span className="text-sm">Comfortable</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="density"
                  checked={density === "compact"}
                  onChange={() => onDensityChange("compact")}
                  className="accent-blue-600"
                />
                <span className="text-sm">Compact</span>
              </label>
            </div>
          </div>
          <div className="mb-2 text-xs font-semibold text-gray-600">Column visibility</div>
          <div className="flex flex-col gap-1">
            <SortableColumnList
              columns={orderedColumns}
              visible={visible}
              onToggle={onToggle}
              onOrderChange={onColumnOrderChange}
            />
          </div>
          <Button
            variant="outline"
            className="mt-6 text-blue-700 border-blue-200 hover:bg-blue-50"
            onClick={onReset}
          >
            Reset
          </Button>
        </div>
      </div>
    </div>
  );
}