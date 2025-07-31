import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Download,
  Filter,
  Plus,
  RefreshCw,
  Phone,
  Video,
  Monitor,
  Users as UsersIcon,
  Trash2,
  MoreVertical,
  SlidersHorizontal,
} from "lucide-react";
import {
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { ColumnSettingsPanel } from "@/components/ColumnSettingsPanel";
import { TablePageLayout } from "@/components/TablePageLayout";
import { DataTable, DataTableColumn } from "@/components/DataTable";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

// ... USERS, STATUS_COLORS, etc. unchanged ...

export default function Users() {
  // ... state and logic unchanged ...

  return (
    <TablePageLayout
      title="Users"
      actions={
        <Button className="bg-black text-white hover:bg-gray-900 flex items-center gap-2 px-4 py-2 rounded" size="sm">
          <Plus className="w-5 h-5 mr-1" />
          Add user
        </Button>
      }
      actionBar={selected.length > 0 ? selectionBar : defaultBar}
      rightPanel={
        <ColumnSettingsPanel
          open={panelOpen}
          onOpenChange={setPanelOpen}
          visible={visible}
          onToggle={handleToggleColumn}
          onReset={handleResetColumns}
          density={density}
          onDensityChange={setDensity}
        />
      }
      rightPanelOpen={panelOpen}
      panelWidth={340}
    >
      <div className="flex-1 min-h-0 min-w-0 flex flex-col">
        <div
          className="flex-1 min-h-0 min-w-0 flex flex-col overflow-x-auto"
          style={{
            transition: "max-width 0.3s cubic-bezier(.4,1,.4,1)",
          }}
        >
          <DataTable
            columns={columns}
            rows={paged}
            rowKey={u => u.id}
            selected={selected}
            onSelect={setSelected}
            onToggleRow={toggleSelect}
            allSelected={allSelected}
            someSelected={someSelected}
            onSelectAll={handleSelectAllCheckbox}
            sortKey="name"
            sortDirection={nameSort}
            onSort={colKey => {
              if (colKey === "name") handleNameSort();
            }}
            density={density}
            emptyMessage="No users found."
          />
        </div>
        {/* Sticky Pagination */}
        <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-10 flex items-center justify-between mt-2 flex-wrap gap-2 px-0 py-3 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Rows per page</span>
            <select
              className="border border-gray-300 rounded px-2 py-1 text-sm"
              value={rowsPerPage}
              onChange={handleRowsPerPage}
            >
              {PAGE_SIZE_OPTIONS.map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>
          <div className="text-sm text-gray-600">
            {total === 0
              ? "0"
              : `${(page - 1) * rowsPerPage + 1}-${Math.min(page * rowsPerPage, total)} of ${total}`}
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full"
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Button>
            <span className="text-sm">{`Page ${page}/${pageCount || 1}`}</span>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full"
              disabled={page === pageCount || pageCount === 0}
              onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
            >
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Button>
          </div>
        </div>
      </div>
    </TablePageLayout>
  );
}