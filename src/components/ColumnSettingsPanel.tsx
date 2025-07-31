import React from "react";
import { SquareCheckbox } from "@/components/SquareCheckbox";
import { Button } from "@/components/ui/button";
import { X, GripVertical, Lock } from "lucide-react";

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
};

export function ColumnSettingsPanel({
  open,
  onOpenChange,
  visible,
  onToggle,
  onReset,
  density,
  onDensityChange,
}: Props) {
  // Always render the panel for animation, but slide it out when closed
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
            {COLUMNS.map((col) => (
              <div key={col.key} className="flex items-center gap-2 py-1">
                <GripVertical className="w-4 h-4 text-gray-400" />
                {col.locked ? (
                  <>
                    <span className="flex items-center gap-1 text-sm font-medium text-gray-900">
                      {col.label}
                      <Lock className="w-3 h-3 ml-1 text-gray-400" />
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-sm text-gray-900 flex-1">{col.label}</span>
                    <SquareCheckbox
                      checked={visible[col.key]}
                      onCheckedChange={() => onToggle(col.key)}
                      aria-label={`Show ${col.label}`}
                      className="w-4 h-4"
                      iconClassName="w-3 h-3"
                    />
                  </>
                )}
              </div>
            ))}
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