import { GoToLogo } from "@/components/GoToLogo";
import { ChevronDown, ChevronUp, Calendar, HelpCircle, MapPin, ChevronRight, ExternalLink } from "lucide-react";
import React, { useRef, useState } from "react";
import { useAccount } from "@/context/AccountContext";
import { useUser } from "@/context/UserContext";
import { Link } from "react-router-dom";

function ProfileDropdown({
  open,
  anchorRef,
  onClose,
  user,
  accountName,
}: {
  open: boolean;
  anchorRef: React.RefObject<HTMLDivElement>;
  onClose: () => void;
  user: { name: string; avatar: string; online: boolean };
  accountName: string;
}) {
  // Position dropdown under avatar
  const [pos, setPos] = React.useState<{ top: number; left: number } | null>(null);

  React.useLayoutEffect(() => {
    if (open && anchorRef.current) {
      const rect = anchorRef.current.getBoundingClientRect();
      setPos({
        top: rect.bottom + 6,
        left: rect.right - 260,
      });
    }
  }, [open, anchorRef]);

  if (!open || !pos) return null;

  return (
    <div
      className="fixed z-50 bg-white rounded-xl shadow-2xl border border-gray-100"
      style={{
        top: pos.top,
        left: pos.left,
        minWidth: 220,
        maxWidth: 260,
        width: 260,
        padding: 0,
        overflow: "hidden",
      }}
      tabIndex={-1}
      role="menu"
    >
      {/* User info */}
      <div className="flex flex-col items-center pt-4 pb-1 px-4">
        <div className="relative">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-11 h-11 rounded-full object-cover border border-gray-200"
          />
          {/* Online dot */}
          <span className="absolute bottom-0.5 right-0.5 w-3 h-3 bg-white rounded-full flex items-center justify-center">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full border-2 border-white" />
          </span>
        </div>
        <div className="mt-1 text-base font-semibold text-black">{user.name}</div>
        <div className="text-xs text-gray-600 mb-1">Available</div>
      </div>
      {/* Set status */}
      <button
        className="flex items-center justify-between w-full px-4 py-2 text-sm text-black hover:bg-gray-100 transition-colors"
        style={{ background: "none", border: "none", outline: "none", cursor: "pointer" }}
        tabIndex={0}
        type="button"
      >
        <span>Set status</span>
        <ChevronRight className="w-4 h-4 text-gray-400" />
      </button>
      <div className="border-t border-gray-200" />
      {/* Account section */}
      <div className="px-4 pt-2 pb-1">
        <div className="text-[10px] font-semibold text-gray-500 mb-1">Account</div>
        <button
          className="flex items-center justify-between w-full text-sm text-black hover:bg-gray-100 transition-colors rounded px-0 py-1"
          style={{ background: "none", border: "none", outline: "none", cursor: "pointer" }}
          tabIndex={0}
          type="button"
        >
          <span className="truncate max-w-[120px] text-left">{accountName}</span>
          <ChevronRight className="w-4 h-4 text-gray-400" />
        </button>
      </div>
      <div className="border-t border-gray-200" />
      {/* Menu items */}
      <div className="flex flex-col px-0 py-0">
        <button
          className="flex items-center w-full px-4 py-2 text-sm text-black hover:bg-gray-100 transition-colors"
          style={{ background: "none", border: "none", outline: "none", cursor: "pointer" }}
          tabIndex={0}
          type="button"
        >
          <span className="flex-1 text-left">Edit Profile</span>
          <ExternalLink className="w-4 h-4 ml-2 text-gray-500" />
        </button>
        <button
          className="flex items-center w-full px-4 py-2 text-sm text-black hover:bg-gray-100 transition-colors"
          style={{ background: "none", border: "none", outline: "none", cursor: "pointer" }}
          tabIndex={0}
          type="button"
        >
          <span className="flex-1 text-left">Keyboard shortcuts</span>
        </button>
        <Link
          to="/app/settings"
          className="flex items-center w-full px-4 py-2 text-sm text-black hover:bg-gray-100 transition-colors"
          style={{ background: "none", border: "none", outline: "none", cursor: "pointer" }}
          tabIndex={0}
          onClick={onClose}
        >
          <span className="flex-1 text-left">Settings</span>
        </Link>
        <button
          className="flex items-center w-full px-4 py-2 text-sm text-black hover:bg-gray-100 transition-colors"
          style={{ background: "none", border: "none", outline: "none", cursor: "pointer" }}
          tabIndex={0}
          type="button"
        >
          <span className="flex-1 text-left">Contact my admin</span>
        </button>
      </div>
      <div className="border-t border-gray-200" />
      {/* Sign out */}
      <button
        className="flex items-center w-full px-4 py-2 text-sm text-black hover:bg-gray-100 transition-colors"
        style={{ background: "none", border: "none", outline: "none", cursor: "pointer" }}
        tabIndex={0}
        type="button"
      >
        <span className="flex-1 text-left">Sign out</span>
      </button>
      <div className="border-t border-gray-200" />
      {/* Version info */}
      <div className="px-4 py-2 text-[10px] text-gray-500 font-semibold">
        GoTo 0.679.3
        <div className="font-normal text-gray-400">Agent state sync enabled</div>
      </div>
    </div>
  );
}

export function AppTopBar() {
  const { accounts, currentAccount, setCurrentAccount } = useAccount();
  const { currentUser } = useUser();
  const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [hover, setHover] = useState(false);
  const accountBtnRef = useRef<HTMLButtonElement | null>(null);
  const avatarRef = useRef<HTMLDivElement | null>(null);

  // Close account dropdown on outside click
  React.useEffect(() => {
    if (!accountDropdownOpen) return;
    function handle(e: MouseEvent) {
      if (
        accountBtnRef.current &&
        !accountBtnRef.current.contains(e.target as Node)
      ) {
        setAccountDropdownOpen(false);
      }
    }
    window.addEventListener("mousedown", handle);
    return () => window.removeEventListener("mousedown", handle);
  }, [accountDropdownOpen]);

  // Close profile dropdown on outside click
  React.useEffect(() => {
    if (!profileDropdownOpen) return;
    function handle(e: MouseEvent) {
      if (
        avatarRef.current &&
        !avatarRef.current.contains(e.target as Node)
      ) {
        setProfileDropdownOpen(false);
      }
    }
    window.addEventListener("mousedown", handle);
    return () => window.removeEventListener("mousedown", handle);
  }, [profileDropdownOpen]);

  const user = currentUser || {
    name: "User",
    avatar: "",
    online: false,
  };

  // Button background: white by default, gray on hover or open
  const btnBg =
    hover || accountDropdownOpen
      ? "bg-gray-100"
      : "bg-white";

  return (
    <header className="w-full bg-white border-b border-gray-200 flex items-center h-[46px] px-4" style={{ minHeight: 46, height: 46 }}>
      {/* Logo */}
      <GoToLogo width="64" />
      {/* Divider */}
      <div className="mx-4 h-8 border-l border-gray-300" />
      {/* Account name with dropdown */}
      <div className="relative">
        <button
          ref={accountBtnRef}
          className={`flex items-center gap-1 text-base font-medium text-black rounded-md px-3 py-1 transition min-w-[160px] ${btnBg}`}
          style={{ minWidth: 220, maxWidth: 260, fontSize: 15 }}
          type="button"
          onClick={() => setAccountDropdownOpen((v) => !v)}
          aria-haspopup="listbox"
          aria-expanded={accountDropdownOpen}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          <span className="truncate">{currentAccount}</span>
          {accountDropdownOpen ? (
            <ChevronUp className="w-4 h-4 ml-1 text-gray-500" />
          ) : (
            <ChevronDown className="w-4 h-4 ml-1 text-gray-500" />
          )}
        </button>
        {accountDropdownOpen && (
          <div
            className="absolute left-0 mt-2 bg-white rounded-xl shadow-2xl border border-gray-100 z-50"
            style={{
              minWidth: 180,
              maxWidth: 260,
              width: 220,
              padding: 0,
              overflowY: "auto",
              maxHeight: 320,
            }}
            tabIndex={-1}
            role="listbox"
          >
            {accounts.map((account) => (
              <button
                key={account}
                className={`w-full text-left px-4 py-2 text-sm font-medium truncate transition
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
                  fontSize: 14,
                  borderRadius: 0,
                  background: account === currentAccount ? "#f3f4f6" : "transparent",
                }}
                onClick={() => {
                  setCurrentAccount(account);
                  setAccountDropdownOpen(false);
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
      <div className="flex-1 max-w-2xl mx-8 flex justify-center">
        <div className="relative w-full max-w-lg">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
              <path stroke="currentColor" strokeWidth="2" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"/>
            </svg>
          </span>
          <input
            className="w-full pl-10 pr-3 py-1.5 rounded bg-gray-100 text-gray-700 placeholder-gray-500 focus:outline-none focus:bg-gray-100 border-0 shadow-none"
            placeholder="Search"
            type="text"
            aria-label="Search"
            style={{ fontSize: 15 }}
          />
        </div>
      </div>
      {/* Right icons */}
      <div className="flex items-center gap-4 ml-2">
        <button className="p-1 rounded hover:bg-gray-100" aria-label="Calendar">
          <Calendar className="w-4 h-4 text-black" />
        </button>
        <button className="p-1 rounded hover:bg-gray-100" aria-label="Help">
          <HelpCircle className="w-4 h-4 text-black" />
        </button>
        <button className="p-1 rounded hover:bg-gray-100 relative" aria-label="Notifications">
          <MapPin className="w-4 h-4 text-black" />
          {/* Red dot for notification */}
          <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
        </button>
        {/* User avatar */}
        <div className="relative" ref={avatarRef}>
          <img
            src={user.avatar}
            alt={user.name}
            className="w-7 h-7 rounded-full object-cover border border-gray-200 cursor-pointer"
            onClick={() => setProfileDropdownOpen((v) => !v)}
            aria-label="Open profile menu"
            tabIndex={0}
            style={{ outline: "none" }}
          />
          {/* Online dot */}
          <span className="absolute bottom-0 right-0 w-2 h-2 bg-green-500 border-2 border-white rounded-full" />
          <ProfileDropdown
            open={profileDropdownOpen}
            anchorRef={avatarRef}
            onClose={() => setProfileDropdownOpen(false)}
            user={{...user, online: true}}
            accountName={currentAccount}
          />
        </div>
      </div>
    </header>
  );
}