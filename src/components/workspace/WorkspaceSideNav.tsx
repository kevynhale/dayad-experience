import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, FlaskConical, FolderKanban, Beaker, GraduationCap, UserCog, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { astroBloomColors, astroBloomFonts } from '@/styles/astroBloomDesignSystem';

type SideNavProps = {
  expanded: boolean;
  setExpanded: (expanded: boolean) => void;
};

export function WorkspaceSideNav({ expanded, setExpanded }: SideNavProps) {
  const navItems = [
    { label: 'Home', icon: Home, to: '/goto-workspace/home' },
    { label: 'Demos', icon: FlaskConical, to: '/goto-workspace/demos' },
    { label: 'Projects', icon: FolderKanban, to: '/goto-workspace/projects' },
    { label: 'Research', icon: Beaker, to: '/goto-workspace/research' },
    { label: 'Training', icon: GraduationCap, to: '/goto-workspace/training' },
    { label: 'Admin', icon: UserCog, to: '/goto-workspace/admin' },
  ];

  return (
    <nav className={`bg-[${astroBloomColors.primary}] border-r border-gray-200 flex flex-col transition-all duration-200 ${expanded ? 'w-56' : 'w-16'}`}>
      <div className="flex-1 pt-4">
        {navItems.map(item => (
          <NavLink
            key={item.label}
            to={item.to}
            className={({ isActive }) => `flex items-center h-10 mx-2 px-2 rounded-md text-sm font-medium transition-colors ${isActive ? `bg-[${astroBloomColors.accent}] text-[${astroBloomColors.dark}]` : `text-white hover:bg-[${astroBloomColors.secondary}] hover:text-[${astroBloomColors.dark}]`} ${astroBloomFonts.heading}`}
          >
            <item.icon className="w-5 h-5" />
            {expanded && <span className="ml-3">{item.label}</span>}
          </NavLink>
        ))}
      </div>
      <div className="p-2 border-t border-gray-200">
        <button onClick={() => setExpanded(!expanded)} className="w-full flex items-center justify-center h-10 rounded-md text-white hover:bg-[${astroBloomColors.secondary}]">
          {expanded ? <ChevronsLeft className="w-5 h-5" /> : <ChevronsRight className="w-5 h-5" />}
        </button>
      </div>
    </nav>
  );
}