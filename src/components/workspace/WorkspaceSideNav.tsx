import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, FlaskConical, FolderKanban, Beaker, GraduationCap, UserCog, ChevronsLeft, ChevronsRight } from 'lucide-react';

type SideNavProps = {
  expanded: boolean;
  setExpanded: (expanded: boolean) => void;
};

const BRAND_COLOR = "#6EE7B7";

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
    <nav className={`transition-all duration-200 ${expanded ? 'w-56' : 'w-16'}`} style={{
      background: "#000",
      minWidth: expanded ? 224 : 64,
      maxWidth: expanded ? 224 : 64,
      width: expanded ? 224 : 64,
      borderRight: "1px solid #222",
      height: "100%",
      display: "flex",
      flexDirection: "column"
    }}>
      <div className="flex-1 pt-4">
        {navItems.map(item => (
          <NavLink
            key={item.label}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center h-10 mx-2 px-2 rounded-md text-sm font-medium transition-colors
              ${isActive ? 'bg-white' : 'hover:bg-white/10'}
              `
            }
            style={({ isActive }) => ({
              color: isActive ? BRAND_COLOR : "#fff",
              background: isActive ? "#fff" : "transparent",
              fontWeight: isActive ? 600 : 400,
              minHeight: 40,
              height: 40,
              borderRadius: 8,
              textDecoration: "none",
            })}
          >
            <item.icon className="w-5 h-5" style={{ color: "inherit" }} />
            {expanded && <span className="ml-3" style={{ color: "inherit" }}>{item.label}</span>}
          </NavLink>
        ))}
      </div>
      <div className="p-2 border-t border-gray-200 dark:border-gray-800">
        <button onClick={() => setExpanded(!expanded)} className="w-full flex items-center justify-center h-10 rounded-md text-white hover:bg-white/10">
          {expanded ? <ChevronsLeft className="w-5 h-5" /> : <ChevronsRight className="w-5 h-5" />}
        </button>
      </div>
    </nav>
  );
}