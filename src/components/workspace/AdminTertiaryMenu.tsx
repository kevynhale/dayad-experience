import React from 'react';
import { NavLink } from 'react-router-dom';
import { Code, Users } from 'lucide-react';
import { astroBloomColors, astroBloomFonts } from '@/styles/astroBloomDesignSystem';

export function AdminTertiaryMenu() {
  const menuItems = [
    { label: 'APIs', icon: Code, to: '/goto-workspace/admin/apis' },
    { label: 'Users', icon: Users, to: '/goto-workspace/admin/users' },
  ];

  return (
    <aside className={`bg-gray-50 dark:bg-gray-950 border-r border-gray-200 dark:border-gray-800 flex flex-col w-64 min-w-[220px] h-full min-h-0`}>
      <div className="px-6 mb-6 pt-6">
        <h2 className={`text-2xl font-bold text-black dark:text-white ${astroBloomFonts.heading}`}>Admin</h2>
      </div>
      <nav className="flex flex-col gap-1">
        {menuItems.map(item => (
          <NavLink
            key={item.label}
            to={item.to}
            className={({ isActive }) => `flex items-center h-10 mx-2 px-2 rounded-md text-sm font-medium transition-colors ${isActive ? `bg-[${astroBloomColors.accent}] text-[${astroBloomColors.dark}]` : `text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800/50`} ${astroBloomFonts.heading}`}
          >
            <item.icon className="w-5 h-5" />
            <span className="ml-3">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}