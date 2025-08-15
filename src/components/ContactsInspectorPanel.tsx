import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Users, User, Settings, PieChart, ChevronDown, Plus } from "lucide-react";

const GOTO_GREEN = "#1b8756";

export function ContactsInspectorPanel() {
  const location = useLocation();
  const [favoritesOpen, setFavoritesOpen] = useState(true);

  const menuItems = [
    { to: "/app/contacts/all", label: "All contacts", icon: Users },
    { to: "/app/contacts/groups", label: "Groups", icon: User },
    { to: "/app/contacts/segments", label: "Segments", icon: PieChart },
    { to: "/app/contacts/settings", label: "Settings", icon: Settings },
  ];

  return (
    <aside
      className="flex flex-col h-full"
      style={{
        width: "100%",
        maxWidth: 270,
        minWidth: 0,
        background: "#f7f7f7",
        borderRight: "1px solid #e5e7eb",
        boxSizing: "border-box",
      }}
    >
      <div className="px-4 pt-6 pb-2">
        <h2 className="font-bold text-lg mb-4">Contacts</h2>
        <button
          className="flex items-center justify-center w-full bg-black text-white font-semibold rounded-md"
          style={{
            minWidth: 0,
            height: 32,
            fontSize: 13,
            gap: 4,
            lineHeight: 1.1,
            borderRadius: 5,
            paddingLeft: 0,
            paddingRight: 0,
            marginBottom: 0,
            marginTop: 0,
            boxShadow: "none",
            transition: "background 0.15s",
          }}
          type="button"
        >
          <Plus className="w-5 h-5 mr-1" />
          <span>Create</span>
        </button>
      </div>
      <nav className="flex flex-col mt-4">
        {menuItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 text-sm font-medium transition-colors ${
                isActive ? "bg-[#eaf4ef] text-[#1b8756]" : "text-black hover:bg-gray-100"
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="px-4 pt-6 pb-2">
        <button
          className="flex items-center gap-2 w-full py-0 bg-transparent border-0 focus:outline-none"
          style={{
            minHeight: 33,
            fontWeight: 700,
            fontSize: 15,
            textAlign: "left",
            cursor: "pointer",
            background: "none",
          }}
          onClick={() => setFavoritesOpen(v => !v)}
          aria-expanded={favoritesOpen}
          type="button"
        >
          <ChevronDown className={`w-5 h-5 text-gray-700 transition-transform ${favoritesOpen ? '' : '-rotate-90'}`} />
          <span>Favorites</span>
        </button>
        {favoritesOpen && (
          <div className="flex flex-col items-center text-center text-gray-400 py-4">
            <Users className="w-10 h-10 mb-2" style={{ color: "rgba(0,0,0,.3)" }} />
            <span className="text-base">Your favorite contacts will appear here</span>
          </div>
        )}
      </div>
    </aside>
  );
}