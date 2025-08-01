import React from "react";

// Example data structure for INBOXES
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

// Define the InboxTable component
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
  visible = { name: true, channels: true, team: true },
  columnOrder = ["name", "channels", "team"],
}: InboxTableProps) {
  return (
    <div className="p-4">
      <table className="min-w-full border">
        <thead>
          <tr>
            {columnOrder.map(
              (col) =>
                visible[col] && (
                  <th key={col} className="border px-2 py-1 text-left capitalize">
                    {col}
                  </th>
                )
            )}
          </tr>
        </thead>
        <tbody>
          {inboxes.map((inbox) => (
            <tr key={inbox.id}>
              {columnOrder.map((col) => {
                if (!visible[col]) return null;
                if (col === "name") return <td key={col} className="border px-2 py-1">{inbox.name}</td>;
                if (col === "channels")
                  return (
                    <td key={col} className="border px-2 py-1">
                      {inbox.channels && inbox.channels.length > 0
                        ? inbox.channels.map((ch) => ch.label).join(", ")
                        : "—"}
                    </td>
                  );
                if (col === "team")
                  return (
                    <td key={col} className="border px-2 py-1">
                      {inbox.team && inbox.team.length > 0
                        ? inbox.team.map((m) => m.initials).join(", ")
                        : "—"}
                    </td>
                  );
                return null;
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export { InboxTable };