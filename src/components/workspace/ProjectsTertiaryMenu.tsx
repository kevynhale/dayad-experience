import React from 'react';
import { NavLink } from 'react-router-dom';
import { Bot, LayoutGrid } from 'lucide-react';

export function ProjectsTertiaryMenu() {
  const menuItems = [
    { label: 'Prototype & Replay', icon: Bot, to: '/goto-workspace/projects/prototype-replay' },
    { label: 'Initiatives', icon: LayoutGrid, to: '/goto-workspace/projects/initiatives' },
  ];

  return (
    <aside className="bg-gray-50 dark:bg-gray-950 border-r border-gray-200 dark:border-gray-800 flex flex-col w-64 min-w-[220px] h-full min-h-0 flex-shrink-0" style={{ position: 'relative', overflow: 'visible' }}>
      <div className="px-6 mb-6 pt-6">
        <h2 className="text-2xl font-bold text-black dark:text-white">Projects</h2>
      </div>
      <nav className="flex flex-col gap-1 flex-shrink-0">
        {menuItems.map(item => (
          <NavLink
            key={item.label}
            to={item.to}
            className={({ isActive }) => `flex items-center h-10 mx-2 px-2 rounded-md text-sm font-medium transition-colors ${isActive ? 'bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800/50'}`}
          >
            <item.icon className="w-5 h-5" />
            <span className="ml-3">{item.label}</span>
          </NavLink>
        ))}
      </nav>
      {/* Spacer to push content to top, never scroll */}
      <div className="flex-1" />
    </aside>
  );
}