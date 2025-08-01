import React from "react";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal, Plus } from "lucide-react";

export const INBOXES = [
  {
    id: 1,
    name: "Location",
    channels: [{ type: "phone", label: "+1 385 300 2743" }],
    team: [{ name: "Alice Martin", initials: "AM", color: "bg-blue-500" }],
  },
  {
    id: 2,
    name: "Lorena test",
    channels: [],
    team: [{ name: "Rosa Cruz", initials: "RC", color: "bg-green-500" }],
  },
];

type Inbox = typeof INBOXES[number];
type ColumnKey = "name" | "channels" | "team";

type InboxTableProps = {
  inboxes: Inbox[];
  onOpenTablePanel?: (props: any) => void;
  visible?: Record<ColumnKey, boolean>;
  density?: "comfortable" | "compact";
  columnOrder?: ColumnKey[];
  setVisible?: (v: Record<ColumnKey, boolean>) => void;
  setDensity?: (d: "comfortable" | "compact") => void;
  setColumnOrder?: (order: ColumnKey[]) => void;
  rightPanelOpen?: boolean;
};

export function InboxTable({
  inboxes,
  onOpenTablePanel,
  visible = { name: true, channels: true, team: true },
  density = "comfortable",
  columnOrder = ["name", "channels", "team"],
}: InboxTableProps) {
  // Table row/column padding based on density
  const rowPad = density === "compact" ? "py-2" : "py-3";
  const cellPad = density === "compact" ? "px-2" : "px-4";

  return (
    <div className="flex flex-col min-h-0 min-w-0 h-full bg-white dark:bg-[#23272c] relative">
      {/* Header */}
      <div className="flex items-center justify-between px-6 pt-8 pb-2">
        <h1 className="text-3xl font-bold text-black dark:text-white">Inboxes</h1>
        <Button className="bg-black dark:bg-[#181c20] text-white hover:bg-gray-900 dark:hover:bg-[#23272c] flex items-center gap-2 px-4 py-2 rounded" size="sm">
          <Plus className="w-5 h-5 mr-1" />
          Add inbox
        </Button>
      </div>
      {/* Table controls */}
      <div className="flex items-center justify-between px-6 mb-4">
        <div />
        <Button
          variant="ghost"
          size="icon"
          className="text-blue-700 dark:text-blue-400 p-0.5 w-8 h-8 hover:bg-transparent focus:bg-transparent"
          aria-label="Modify table"
          onClick={() => {
            if (onOpenTablePanel) {
              onOpenTablePanel({});
            }
          }}
        >
          <SlidersHorizontal className="w-5 h-5" />
        </Button>
      </div>
      {/* Table */}
      <div className="flex-1 min-h-0 px-6 pb-6 min-w-0">
        <div className="flex-1 min-h-0 rounded overflow-x-auto w-full max-w-full min-w-0 bg-white dark:bg-[#23272c]">
          <table className="w-full text-sm" style={{ minWidth: 600 }}>
            <thead>
              <tr className="border-t border-b border-gray-200 dark:border-[#23272c]">
                {columnOrder.map((colKey) =>
                  visible[colKey] ? (
                    <th
                      key={colKey}
                      className={`${cellPad} ${rowPad} text-left font-bold bg-white dark:bg-[#23272c] capitalize`}
                    >
                      {colKey === "channels" ? "Channels" : colKey === "team" ? "Team" : "Name"}
                    </th>
                  ) : null
                )}
              </tr>
            </thead>
            <tbody>
              {inboxes.map((inbox) => (
                <tr key={inbox.id} className="border-b border-gray-100 dark:border-[#23272c] hover:bg-gray-50 dark:hover:bg-[#23272c]">
                  {columnOrder.map((colKey) => {
                    if (!visible[colKey]) return null;
                    if (colKey === "name") {
                      return (
                        <td key={colKey} className={`${cellPad} ${rowPad}`}>
                          <span className="font-medium text-black dark:text-white">{inbox.name}</span>
                        </td>
                      );
                    }
                    if (colKey === "channels") {
                      return (
                        <td key={colKey} className={`${cellPad} ${rowPad}`}>
                          {inbox.channels && inbox.channels.length > 0
                            ? inbox.channels.map((ch) => (
                                <span key={ch.label} className="inline-block bg-blue-100 text-blue-800 rounded px-2 py-0.5 text-xs font-medium mr-1">
                                  {ch.label}
                                </span>
                              ))
                            : "—"}
                        </td>
                      );
                    }
                    if (colKey === "team") {
                      return (
                        <td key={colKey} className={`${cellPad} ${rowPad}`}>
                          {inbox.team && inbox.team.length > 0
                            ? inbox.team.map((m) => (
                                <span
                                  key={m.name}
                                  className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-white font-bold text-xs mr-1 ${m.color}`}
                                  title={m.name}
                                >
                                  {m.initials}
                                </span>
                              ))
                            : "—"}
                        </td>
                      );
                    }
                    return null;
                  })}
                </tr>
              ))}
              {inboxes.length === 0 && (
                <tr>
                  <td colSpan={columnOrder.length} className="text-center py-8 text-gray-400 dark:text-gray-500">
                    No inboxes found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}