import { GoToLogoSvg } from "@/components/GoToLogoSvg";
import { ChevronDown, ChevronUp, Calendar, HelpCircle, MapPin } from "lucide-react";
import React, { useRef, useState } from "react";
import { useAccount } from "@/context/AccountContext";

export function AppTopBar() {
  const { accounts, currentAccount, setCurrentAccount } = useAccount();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [hover, setHover] = useState(false);
  const btnRef = useRef<HTMLButtonElement | null>(null);

  // Close dropdown on outside click
  React.useEffect(() => {
    if (!dropdownOpen) return;
    function handle(e: MouseEvent) {
      if (
        btnRef.current &&
        !btnRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    window.addEventListener("mousedown", handle);
    return () => window.removeEventListener("mousedown", handle);
  }, [dropdownOpen]);

  // Demo user/avatar
  const user = {
    name: "Kevyn Hale",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    online: true,
  };

  // Button background: white by default, gray on hover or open
  const btnBg =
    hover || dropdownOpen
      ? "bg-gray-100"
      : "bg-white";

  return (
    <header className="w-full bg-white border-b border-gray-200 flex items-center h-[46px] px-4" style={{ minHeight: 46, height: 46 }}>
      {/* Logo */}
      <GoToLogoSvg width={110} height={28} />
      {/* Divider */}
      <div className="mx-4 h-8 border-l border-gray-300" />
      {/* Account name with dropdown */}
      <div className="relative">
        <button
          ref={btnRef}
          className={`flex items-center gap-1 text-lg font-medium text-black rounded-md px-3 py-1 transition min-w-[220px] ${btnBg}`}
          style={{ minWidth: 220, maxWidth: 340 }}
          type="button"
          onClick={() => setDropdownOpen((v) => !v)}
          aria-haspopup="listbox"
          aria-expanded={dropdownOpen}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          <span className="truncate">{currentAccount}</span>
          {dropdownOpen ? (
            <ChevronUp className="w-5 h-5 ml-1 text-gray-500" />
          ) : (
            <ChevronDown className="w-5 h-5 ml-1 text-gray-500" />
          )}
        </button>
        {dropdownOpen && (
          <div
            className="absolute left-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50"
            style={{
              minWidth: 320,
              maxWidth: 400,
              width: "100%",
              padding: 0,
              overflowY: "auto",
              maxHeight: 420,
            }}
            tabIndex={-1}
            role="listbox"
          >
            {accounts.map((account) => (
              <button
                key={account}
                className={`w-full text-left px-5 py-3 text-base font-medium truncate transition
                  ${
                    account === currentAccount
                      ? "bg-gray-100"
                      : "hover:bg-gray-50"
                  }
                `}
                style={{
                  border: "none",
                  outline: "none",
                  cursor: "pointer",
                  fontWeight: 500,
                  fontSize: 17,
                  borderRadius: 0,
                  background: account === currentAccount ? "#f3f4f6" : "transparent",
                }}
                onClick={() => {
                  setCurrentAccount(account);
                  setDropdownOpen(false);
                }}
                aria-selected={account === currentAccount}
                role="option"
              >
                {account}
              </button>
            ))}
          </div>
        )}
      </div>
      {/* Spacer */}
      <div className="flex-1" />
      {/* Search bar */}
      <div className="flex-1 max-w-2xl mx-8">
        <div className="relative w-full">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
              <path stroke="currentColor" strokeWidth="2" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"/>
            </svg>
          </span>
          <input
            className="w-full pl-10 pr-3 py-2 rounded bg-gray-100 text-gray-700 placeholder-gray-500 focus:outline-none focus:bg-gray-100 border-0 shadow-none"
            placeholder="Search"
            type="text"
            aria-label="Search"
            style={{ fontSize: 16 }}
          />
        </div>
      </div>
      {/* Right icons */}
      <div className="flex items-center gap-6 ml-2">
        <button className="p-1 rounded hover:bg-gray-100" aria-label="Calendar">
          <Calendar className="w-5 h-5 text-black" />
        </button>
        <button className="p-1 rounded hover:bg-gray-100" aria-label="Help">
          <HelpCircle className="w-5 h-5 text-black" />
        </button>
        <button className="p-1 rounded hover:bg-gray-100 relative" aria-label="Notifications">
          <MapPin className="w-5 h-5 text-black" />
          {/* Red dot for notification */}
          <span className="absolute top-0.5 right-0.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
        </button>
        {/* User avatar */}
        <div className="relative">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-8 h-8 rounded-full object-cover border border-gray-200"
          />
          {/* Online dot */}
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full" />
        </div>
      </div>
    </header>
  );
}