import React, { useState } from "react";
import { X, ChevronDown, ChevronRight } from "lucide-react";

type UserGroup = {
  id: number;
  name: string;
  color: string;
  children?: UserGroup[];
  parentId?: number | null;
};

type AddUserGroupModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (name: string, parentId: number | null) => void;
  groups: UserGroup[];
};

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

// Flatten group tree for search/filter
function flattenGroups(groups: UserGroup[], depth = 0, parentId: number | null = null) {
  let result: Array<{ group: UserGroup; depth: number }> = [];
  for (const group of groups) {
    if (group.parentId === parentId || (!group.parentId && parentId === null)) {
      result.push({ group, depth });
      if (group.children) {
        result = result.concat(flattenGroups(group.children, depth + 1, group.id));
      }
    }
  }
  return result;
}

export function AddUserGroupModal({ open, onOpenChange, onSave, groups }: AddUserGroupModalProps) {
  const [name, setName] = useState("");
  const [parentId, setParentId] = useState<number | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});
  const [dropdownAnchor, setDropdownAnchor] = useState<HTMLDivElement | null>(null);

  // For accessibility, close modal on Escape
  React.useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onOpenChange]);

  // Tree dropdown logic
  function renderGroupOptions(groups: UserGroup[], depth = 0) {
    return groups.map((group) => {
      const hasChildren = group.children && group.children.length > 0;
      const isExpanded = !!expanded[group.id];
      return (
        <React.Fragment key={group.id}>
          <div
            className="flex items-center px-4 py-2 cursor-pointer hover:bg-gray-100"
            style={{ paddingLeft: 16 + depth * 24 }}
            onClick={() => {
              if (hasChildren) {
                setExpanded((exp) => ({ ...exp, [group.id]: !isExpanded }));
              } else {
                setParentId(group.id);
                setDropdownOpen(false);
              }
            }}
            tabIndex={0}
            onKeyDown={e => {
              if (e.key === "Enter" || e.key === " ") {
                if (hasChildren) {
                  setExpanded((exp) => ({ ...exp, [group.id]: !isExpanded }));
                } else {
                  setParentId(group.id);
                  setDropdownOpen(false);
                }
              }
            }}
            aria-selected={parentId === group.id}
            role="option"
          >
            {hasChildren ? (
              <span
                className="mr-2 flex items-center"
                onClick={e => {
                  e.stopPropagation();
                  setExpanded((exp) => ({ ...exp, [group.id]: !isExpanded }));
                }}
                tabIndex={-1}
                style={{ width: 18 }}
              >
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-gray-500" />
                )}
              </span>
            ) : (
              <span style={{ width: 18 }} />
            )}
            <span
              className="inline-flex items-center justify-center rounded-full font-bold text-white mr-2"
              style={{
                width: 32,
                height: 32,
                background: group.color,
                fontSize: 15,
                fontFamily: "sans-serif",
                userSelect: "none",
              }}
            >
              {getInitials(group.name)}
            </span>
            <span className="text-base">{group.name}</span>
          </div>
          {hasChildren && isExpanded && group.children
            ? renderGroupOptions(group.children, depth + 1)
            : null}
        </React.Fragment>
      );
    });
  }

  // Find selected parent group
  function findGroupById(groups: UserGroup[], id: number | null): UserGroup | null {
    for (const group of groups) {
      if (group.id === id) return group;
      if (group.children) {
        const found = findGroupById(group.children, id);
        if (found) return found;
      }
    }
    return null;
  }
  const selectedParent = findGroupById(groups, parentId);

  // Modal content
  if (!open) return null;
  return (
    <div>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-50"
        style={{
          background: "rgba(100, 112, 128, 0.32)",
          backdropFilter: "blur(1.5px)",
        }}
        onClick={() => onOpenChange(false)}
      />
      {/* Modal */}
      <div
        className="fixed z-50 left-1/2 top-1/2 bg-white rounded-lg shadow-xl border border-gray-200"
        style={{
          minWidth: 400,
          maxWidth: "90vw",
          width: 420,
          transform: "translate(-50%, -50%)",
        }}
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-center justify-between px-6 pt-5 pb-2">
          <h2 className="text-xl font-semibold">Add user group</h2>
          <button
            className="p-1 rounded hover:bg-gray-100"
            aria-label="Close"
            onClick={() => onOpenChange(false)}
            type="button"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        <div className="px-6 pb-2">
          <label className="block text-sm font-medium text-black mb-1" htmlFor="group-name">
            Name
          </label>
          <input
            id="group-name"
            className="w-full border border-gray-300 rounded px-3 py-2 mb-4 text-base focus:outline-none focus:ring-2 focus:ring-blue-200"
            placeholder="Enter a group name"
            value={name}
            onChange={e => setName(e.target.value)}
            autoFocus
          />
          <label className="block text-sm font-medium text-black mb-1" htmlFor="parent-group">
            Parent group
          </label>
          <div className="relative" ref={setDropdownAnchor}>
            <button
              id="parent-group"
              type="button"
              className="w-full border border-gray-300 rounded px-3 py-2 text-base text-left flex items-center justify-between bg-white"
              onClick={() => setDropdownOpen((v) => !v)}
              aria-haspopup="listbox"
              aria-expanded={dropdownOpen}
            >
              <span className="truncate">
                {selectedParent ? (
                  <>
                    <span
                      className="inline-flex items-center justify-center rounded-full font-bold text-white mr-2"
                      style={{
                        width: 28,
                        height: 28,
                        background: selectedParent.color,
                        fontSize: 14,
                        fontFamily: "sans-serif",
                        userSelect: "none",
                        verticalAlign: "middle",
                      }}
                    >
                      {getInitials(selectedParent.name)}
                    </span>
                    {selectedParent.name}
                  </>
                ) : (
                  <span className="text-gray-400">Select parent group</span>
                )}
              </span>
              <ChevronDown className="w-5 h-5 text-gray-500 ml-2" />
            </button>
            {dropdownOpen && (
              <div
                className="absolute left-0 mt-1 bg-white rounded-lg shadow-xl border border-gray-200 z-50"
                style={{
                  minWidth: 380,
                  maxHeight: 340,
                  overflowY: "auto",
                }}
                tabIndex={-1}
                role="listbox"
              >
                {renderGroupOptions(groups)}
                <div
                  className="flex items-center px-4 py-2 cursor-pointer hover:bg-gray-100"
                  style={{ paddingLeft: 16 }}
                  onClick={() => {
                    setParentId(null);
                    setDropdownOpen(false);
                  }}
                  tabIndex={0}
                  role="option"
                  aria-selected={parentId === null}
                >
                  <span style={{ width: 18 }} />
                  <span className="inline-flex items-center justify-center rounded-full font-bold text-gray-700 bg-gray-200 mr-2" style={{ width: 32, height: 32, fontSize: 15, fontFamily: "sans-serif" }}>—</span>
                  <span className="text-base">No parent group</span>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="border-t border-gray-200 mt-4" />
        <div className="flex justify-end gap-2 px-6 py-4">
          <button
            type="button"
            className="px-4 py-2 rounded border border-gray-300 bg-white text-black font-medium hover:bg-gray-100"
            onClick={() => {
              setName("");
              setParentId(null);
              setDropdownOpen(false);
              onOpenChange(false);
            }}
          >
            Cancel
          </button>
          <button
            type="button"
            className={`px-4 py-2 rounded bg-black text-white font-medium ${name.trim() ? "hover:bg-gray-900" : "opacity-50 cursor-not-allowed"}`}
            disabled={!name.trim()}
            onClick={() => {
              onSave(name.trim(), parentId);
              setName("");
              setParentId(null);
              setDropdownOpen(false);
              onOpenChange(false);
            }}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}