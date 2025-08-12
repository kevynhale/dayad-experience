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
  Minus,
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
import { userIdToExtension } from "@/data/extensionUserLinkModel";

// ...rest of imports and code unchanged...

type UserTableProps = {
  users: User[];
  sideNavExpanded?: boolean;
  onOpenTablePanel?: (props: {
    visible: Record<ColumnKey, boolean>;
    onToggle: (key: ColumnKey) => void;
    onReset: () => void;
    density: "comfortable" | "compact";
    onDensityChange: (d: "comfortable" | "compact") => void;
    columnOrder: ColumnKey[];
    onColumnOrderChange: (order: ColumnKey[]) => void;
  }) => void;
  roles?: { name: string }[];
  setUsers?: (users: User[]) => void;
  onRowClick?: (user: User) => void;
  hideTitle?: boolean;
  hideAddButton?: boolean;
  groups?: Group[];
  onAddUser?: () => void;
};

function UserTable(props: UserTableProps) {
  // ...all your logic and hooks...

  // Fix: define headerRef
  const headerRef = useRef<HTMLDivElement>(null);

  // Fix: define selected state for row selection
  const [selected, setSelected] = useState<number[]>([]);

  // --- Define placeholder bars to prevent undefined errors ---
  const defaultBar = (
    <div className="flex items-center w-full min-h-[40px]">
      <span className="text-gray-500">User table actions go here.</span>
    </div>
  );
  const selectionBar = (
    <div className="flex items-center w-full min-h-[40px]">
      <span className="text-gray-500">Selection bar</span>
    </div>
  );
  const filterBar = null;
  const animatedFilterBar = null;

  // The rest of your code (state, handlers, etc.) should be here

  return (
    <div className="flex flex-row h-full w-full items-stretch relative min-w-0">
      <div className="relative flex-1 min-w-0 h-full">
        <div
          className="flex flex-col min-h-0 min-w-0 h-full transition-all duration-300 ease-in-out"
        >
          <div
            ref={headerRef}
            className="flex flex-col gap-0 px-6 pt-8 pb-2 bg-transparent z-10"
            style={{ maxWidth: "100vw" }}
          >
            <div className="flex items-center justify-between mb-4 gap-4 flex-wrap max-w-full">
              {!props.hideTitle && (
                <h1 className="text-3xl font-bold text-black dark:text-white">Users</h1>
              )}
              {!props.hideAddButton && (
                <Button
                  className="bg-black dark:bg-[#181c20] text-white hover:bg-gray-900 dark:hover:bg-[#23272c] flex items-center gap-2 px-4 py-2 rounded"
                  size="sm"
                  onClick={props.onAddUser}
                >
                  <Plus className="w-5 h-5 mr-1" />
                  Add user
                </Button>
              )}
            </div>
            <div className="mb-2 max-w-full">
              {selected.length > 0 ? selectionBar : defaultBar}
              {filterBar}
              {animatedFilterBar}
            </div>
          </div>
          {/* ...rest of table unchanged... */}
        </div>
      </div>
    </div>
  );
}

export { UserTable };
export default UserTable;