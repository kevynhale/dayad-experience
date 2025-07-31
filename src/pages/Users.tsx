import React, { useState, useRef, useLayoutEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Download,
  Filter,
  Plus,
  Info,
  RefreshCw,
  Phone,
  Video,
  Monitor,
  Users as UsersIcon,
  Trash2,
  MoreVertical,
  SlidersHorizontal,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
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
import { SquareCheckbox } from "@/components/SquareCheckbox";
import { ColumnSettingsPanel } from "@/components/ColumnSettingsPanel";
import { ExportUsersModal } from "@/components/ExportUsersModal";

// ... (rest of the code remains unchanged)

export default function Users({ sideNavExpanded }: UsersProps) {
  // ... (existing state)
  const [exportModalOpen, setExportModalOpen] = useState(false);

  // ... (rest of the code)

  // In both selectionBar and defaultBar, update Download button to open modal
  const selectionBar = (
    <div className="flex items-center w-full min-h-[40px]">
      {/* ... */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <TooltipProvider>
          {/* ... */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-blue-700 hover:bg-blue-50"
                tabIndex={0}
                onClick={() => setExportModalOpen(true)}
              >
                <Download className="w-5 h-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Export selection</TooltipContent>
          </Tooltip>
          {/* ... */}
        </TooltipProvider>
      </div>
    </div>
  );

  const defaultBar = (
    <div className="flex items-center w-full min-h-[40px]">
      {/* ... */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <Button
          variant="ghost"
          size="icon"
          className="text-blue-700 hover:bg-blue-50"
          onClick={() => setExportModalOpen(true)}
        >
          <Download className="w-5 h-5" />
        </Button>
        {/* ... */}
      </div>
    </div>
  );

  // ... (rest of the code)

  return (
    <div className="flex flex-row h-full w-full items-stretch relative">
      {/* ... */}
      {panelOpen && (
        <ColumnSettingsPanel
          open={panelOpen}
          onOpenChange={setPanelOpen}
          visible={visible}
          onToggle={handleToggleColumn}
          onReset={handleResetColumns}
          density={density}
          onDensityChange={setDensity}
          columnOrder={columnOrder}
          onColumnOrderChange={setColumnOrder}
        />
      )}
      <ExportUsersModal open={exportModalOpen} onOpenChange={setExportModalOpen} />
    </div>
  );
}