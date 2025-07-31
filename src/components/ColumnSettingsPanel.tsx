import React, { useState } from "react";
import { SquareCheckbox } from "@/components/SquareCheckbox";
import { Button } from "@/components/ui/button";
import { X, GripVertical, Lock, ChevronDown, Check, ArrowUpRight, Monitor } from "lucide-react";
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

type PanelMode = "table" | "setup" | "cart" | "notifications" | "help" | "gopilot";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  visible?: Record<ColumnKey, boolean>;
  onToggle?: (key: ColumnKey) => void;
  onReset?: () => void;
  density?: "comfortable" | "compact";
  onDensityChange?: (d: "comfortable" | "compact") => void;
  columnOrder?: ColumnKey[];
  onColumnOrderChange?: (order: ColumnKey[]) => void;
  mode?: PanelMode;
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

// --- GOPILOT PANEL/MODAL ---
function GoPilotPanel({ onClose }: { onClose: () => void }) {
  const [input, setInput] = useState("");
  const [modal, setModal] = useState(false);
  const maxLen = 500;

  // For accessibility, focus input when modal opens
  const inputRef = React.useRef<HTMLInputElement>(null);
  React.useEffect(() => {
    if (modal && inputRef.current) {
      inputRef.current.focus();
    }
  }, [modal]);

  // The content of the GoPilot experience
  const content = (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="flex items-center px-5 pt-6 pb-2">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-lg text-black">Need help? Ask GoPilot</span>
          </div>
          <div className="text-xs text-gray-500 font-medium mt-0.5">Powered by OpenAI</div>
        </div>
        <button
          className="mr-2 p-1 rounded hover:bg-gray-100"
          aria-label={modal ? "Show as panel" : "Show as modal"}
          onClick={() => setModal((v) => !v)}
          type="button"
        >
          <Monitor className="w-5 h-5 text-gray-700" />
        </button>
        <button
          className="p-1 rounded hover:bg-gray-100"
          aria-label="Close"
          onClick={() => onClose()}
          type="button"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>
      </div>
      {/* Intro message */}
      <div className="px-5 pt-4 pb-2">
        <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-900 mb-3">
          Hi, I'm GoPilot! As your AI assistant, I can answer all kinds of questions about GoTo products and am always learning more.
        </div>
        <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-900">
          Ask me a question like{" "}
          <a href="#" className="text-blue-600 underline hover:text-blue-800">How do I add a voicemail greeting?</a>
          {" "} ,{" "}
          <a href="#" className="text-blue-600 underline hover:text-blue-800">How do I add SMS to a phone number?</a>
          {" "}or jump right to a page by entering <span className="font-mono text-xs bg-gray-100 px-1 py-0.5 rounded">/</span> and the page you want to visit, like <span className="font-mono text-xs bg-gray-100 px-1 py-0.5 rounded">"/Users"</span>.
        </div>
      </div>
      {/* Chat area (empty for now) */}
      <div className="flex-1" />
      {/* Input bar */}
      <form
        className="px-4 pb-4 pt-2"
        onSubmit={e => {
          e.preventDefault();
          // No-op for now
        }}
      >
        <div className="flex items-end gap-2">
          <div className="flex-1 relative">
            <input
              ref={inputRef}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-200"
              placeholder="Ask a question or jump to a page"
              value={input}
              maxLength={maxLen}
              onChange={e => setInput(e.target.value)}
            />
            <button
              type="submit"
              className="absolute right-2 bottom-2 text-gray-400 hover:text-blue-600"
              tabIndex={-1}
              aria-label="Send"
              disabled={input.trim().length === 0}
            >
              <ArrowUpRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="text-xs text-gray-400 text-right mt-1">{input.length}/{maxLen}</div>
      </form>
    </div>
  );

  // Modal overlay
  if (modal) {
    return (
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/10"
        style={{ animation: "fadeIn 0.2s" }}
        aria-modal="true"
        role="dialog"
      >
        <div className="bg-white rounded-xl shadow-2xl border border-gray-200 w-full max-w-xl mx-4 my-8 flex flex-col"
          style={{ minHeight: 340, minWidth: 350 }}>
          {content}
        </div>
      </div>
    );
  }

  // Side panel
  return (
    <div className="flex flex-col h-full bg-white">
      {content}
    </div>
  );
}

function SetupContent({ onClose }: { onClose: () => void }) {
  // ... unchanged from previous version ...
  const progress = 80;
  const [alwaysShow, setAlwaysShow] = useState(true);

  const steps = [
    {
      title: "Add your locations",
      completed: true,
    },
    {
      title: "Get your phone numbers",
      completed: true,
    },
    {
      title: "Register emergency locations",
      completed: true,
    },
    {
      title: "Create a dial plan",
      completed: true,
    },
    {
      title: "Setup incoming calls",
      completed: false,
    },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-8 pt-8 pb-2">
        <h2 className="text-2xl font-bold text-gray-900">Setup</h2>
        <button
          className="text-gray-500 hover:text-black"
          onClick={onClose}
          aria-label="Close"
          type="button"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      {/* Subtitle */}
      <div className="px-8 text-sm text-gray-600 mb-4">
        Complete these steps to get your account up and running
      </div>
      {/* Progress */}
      <div className="flex items-center justify-between px-8 mb-1">
        <span className="text-xs font-medium text-gray-500">&nbsp;</span>
        <span className="text-base font-semibold text-gray-900">{progress}%</span>
      </div>
      <div className="px-8 mb-6">
        <div className="w-full bg-gray-100 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
      {/* Steps */}
      <div className="flex-1 overflow-y-auto px-8 pb-2">
        <div className="flex flex-col gap-0">
          {steps.map((step, idx) => (
            <React.Fragment key={step.title}>
              <div className="flex items-center py-3">
                {/* Icon */}
                <span className="flex items-center justify-center w-7 h-7 rounded-full border-2 border-black bg-black mr-4">
                  {step.completed ? (
                    <Check className="w-4 h-4 text-white" />
                  ) : (
                    <span className="text-base font-bold text-gray-700">{idx + 1}</span>
                  )}
                </span>
                {/* Title */}
                <span className="text-base font-semibold text-gray-900 flex-1 text-left">{step.title}</span>
                {/* Chevron */}
                <ChevronDown className="w-5 h-5 text-gray-400" />
              </div>
              {idx < steps.length - 1 && (
                <div className="border-t border-gray-200" />
              )}
            </React.Fragment>
          ))}
        </div>
        {/* Checkbox */}
        <div className="mt-6 flex items-center">
          <SquareCheckbox
            checked={alwaysShow}
            onCheckedChange={() => setAlwaysShow((v) => !v)}
            aria-label="Always show setup"
            className="w-5 h-5"
            iconClassName="w-4 h-4"
          />
          <span className="ml-3 text-sm text-gray-900 font-medium">Always show setup</span>
        </div>
      </div>
      {/* Footer */}
      <div className="px-8 pb-6 pt-2">
        <a
          href="#"
          className="flex items-center gap-2 text-blue-700 font-semibold text-base hover:underline"
        >
          {/* Google G icon */}
          <span className="inline-flex items-center justify-center w-6 h-6 rounded bg-white border border-gray-200">
            <svg width="18" height="18" viewBox="0 0 18 18">
              <g>
                <path fill="#4285F4" d="M17.64 9.2045c0-.638-.057-1.252-.163-1.84H9v3.481h4.844a4.137 4.137 0 0 1-1.797 2.717v2.26h2.908c1.703-1.57 2.685-3.885 2.685-6.618z"/>
                <path fill="#34A853" d="M9 18c2.43 0 4.47-.805 5.96-2.18l-2.908-2.26c-.807.54-1.84.86-3.052.86-2.347 0-4.33-1.587-5.04-3.72H.96v2.33A8.997 8.997 0 0 0 9 18z"/>
                <path fill="#FBBC05" d="M3.96 10.7A5.41 5.41 0 0 1 3.5 9c0-.59.1-1.16.26-1.7V4.97H.96A8.997 8.997 0 0 0 0 9c0 1.42.34 2.77.96 3.97l3-2.27z"/>
                <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.43 1.34l2.57-2.57C13.47.81 11.43 0 9 0A8.997 8.997 0 0 0 .96 4.97l3 2.33C4.67 5.17 6.65 3.58 9 3.58z"/>
              </g>
            </svg>
          </span>
          Discover GoTo Connect
        </a>
        <a
          href="#"
          className="block text-blue-700 text-sm mt-2 underline hover:text-blue-900"
        >
          Check your network
        </a>
      </div>
    </div>
  );
}

function PlaceholderPanel({ title }: { title: string }) {
  return (
    <div className="flex flex-col items-center justify-center h-full px-8 pt-8 pb-2">
      <h2 className="text-2xl font-bold mb-2">{title}</h2>
      <div className="text-gray-500 text-base mt-2">This panel is a placeholder for {title.toLowerCase()} content.</div>
    </div>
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
  mode = "table",
}: Props) {
  // Always render the panel for animation, but slide it out when closed
  // The order of columns is determined by columnOrder
  const orderedColumns = columnOrder
    ? columnOrder.map(key => COLUMNS.find(c => c.key === key)!).filter(Boolean)
    : [];

  let content: React.ReactNode = null;
  if (mode === "setup") {
    content = <SetupContent onClose={() => onOpenChange(false)} />;
  } else if (mode === "cart") {
    content = <PlaceholderPanel title="Cart" />;
  } else if (mode === "notifications") {
    content = <PlaceholderPanel title="Notifications" />;
  } else if (mode === "help") {
    content = <PlaceholderPanel title="Help" />;
  } else if (mode === "gopilot") {
    content = <GoPilotPanel onClose={() => onOpenChange(false)} />;
  } else {
    content = (
      <div className="px-6 py-6 flex-1 overflow-y-auto">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-semibold">Modify table</h2>
          <button
            className="ml-2 p-1 rounded hover:bg-gray-100"
            aria-label="Close"
            onClick={() => onOpenChange(false)}
            type="button"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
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
                  onChange={() => onDensityChange && onDensityChange("comfortable")}
                  className="accent-blue-600"
                />
                <span className="text-sm">Comfortable</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="density"
                  checked={density === "compact"}
                  onChange={() => onDensityChange && onDensityChange("compact")}
                  className="accent-blue-600"
                />
                <span className="text-sm">Compact</span>
              </label>
            </div>
          </div>
          <div className="mb-2 text-xs font-semibold text-gray-600">Column visibility</div>
          <div className="flex flex-col gap-1">
            {visible && onToggle && onColumnOrderChange && columnOrder && (
              <SortableColumnList
                columns={orderedColumns}
                visible={visible}
                onToggle={onToggle}
                onOrderChange={onColumnOrderChange}
              />
            )}
          </div>
          {onReset && (
            <Button
              variant="outline"
              className="mt-6 text-blue-700 border-blue-200 hover:bg-blue-50"
              onClick={onReset}
            >
              Reset
            </Button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={[
        "h-full bg-white dark:bg-[#23272c] flex flex-col relative",
        "transition-transform duration-300 ease-in-out",
        open ? "translate-x-0" : "translate-x-full",
        // Remove border and shadow for flush appearance
        "border-0 shadow-none m-0 p-0",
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
      {content}
    </div>
  );
}