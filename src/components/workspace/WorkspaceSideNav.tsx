import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Home, FlaskConical, FolderKanban, Beaker, GraduationCap, UserCog, ChevronsLeft, ChevronsRight } from 'lucide-react';

type SideNavProps = {
  expanded: boolean;
  setExpanded: (expanded: boolean) => void;
};

const STORAGE_KEY = "workspaceSideNavExpanded";

export function WorkspaceSideNav({ expanded, setExpanded }: SideNavProps) {
  const navItems = [
    { label: 'Home', icon: Home, to: '/goto-workspace/home' },
    { label: 'Demos', icon: FlaskConical, to: '/goto-workspace/demos' },
    { label: 'Projects', icon: FolderKanban, to: '/goto-workspace/projects' },
    { label: 'Research', icon: Beaker, to: '/goto-workspace/research' },
    { label: 'Training', icon: GraduationCap, to: '/goto-workspace/training' },
    { label: 'Admin', icon: UserCog, to: '/goto-workspace/admin' },
  ];

  // On mount, set default to collapsed and read from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === null) {
      setExpanded(false);
      localStorage.setItem(STORAGE_KEY, "false");
    } else {
      setExpanded(stored === "true");
    }
    // eslint-disable-next-line
  }, []);

  // Persist expanded state to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, expanded ? "true" : "false");
  }, [expanded]);

  return (
    <nav className={`bg-gray-50 dark:bg-gray-950 border-r border-gray-200 dark:border-gray-800 flex flex-col transition-all duration-200 ${expanded ? 'w-56' : 'w-16'}`}>
      <div className="flex-1 pt-4">
        {navItems.map(item => (
          <NavLink
            key={item.label}
            to={item.to}
            className={({ isActive }) => `flex items-center h-10 mx-2 px-2 rounded-md text-sm font-medium transition-colors ${isActive ? 'bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800/50'}`}
          >
            <item.icon className="w-5 h-5" />
            {expanded && <span className="ml-3">{item.label}</span>}
          </NavLink>
        ))}
      </div>
      <div className="p-2 border-t border-gray-200 dark:border-gray-800">
        <button onClick={() => setExpanded(!expanded)} className="w-full flex items-center justify-center h-10 rounded-md text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800/50">
          {expanded ? <ChevronsLeft className="w-5 h-5" /> : <ChevronsRight className="w-5 h-5" />}
        </button>
      </div>
    </nav>
  );
}