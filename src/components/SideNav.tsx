import {
  MonitorSmartphone,
  MonitorSmartphoneIcon,
  Building2,
  Building2Icon,
  Phone,
  PhoneIcon,
  CreditCard,
  CreditCardIcon,
  Settings as SettingsIcon,
  Settings2,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import React from "react";
import { useTranslation } from "react-i18next";
import { HomeIconUnselected } from "./icons/HomeIconUnselected";
import { HomeIconSelected } from "./icons/HomeIconSelected";
import { PeopleIconUnselected } from "./icons/PeopleIconUnselected";
import { PeopleIconSelected } from "./icons/PeopleIconSelected";
import { InboxIcon } from "./icons/InboxIcon";
import { InboxSolidIcon } from "./icons/InboxSolidIcon";
import { DigitalWorkforceIconUnselected } from "./icons/DigitalWorkforceIconUnselected";
import { DigitalWorkforceIconSelected } from "./icons/DigitalWorkforceIconSelected";

const TOPBAR_HEIGHT = 46; // px, matches TopBar h-12

type SideNavProps = {
  expanded: boolean;
  setExpanded: (v: boolean) => void;
};

export function SideNav({ expanded, setExpanded }: SideNavProps) {
  const location = useLocation();
  const { t } = useTranslation();

  const navItems = [
    {
      label: t('nav.home'),
      icon: HomeIconUnselected,
      solidIcon: HomeIconSelected,
      to: "/",
    },
    {
      label: t('nav.people'),
      icon: PeopleIconUnselected,
      solidIcon: PeopleIconSelected,
      to: "/people",
    },
    {
      label: t('nav.inbox'),
      icon: InboxIcon,
      solidIcon: InboxSolidIcon,
      to: "/inbox",
    },
    {
      label: t('nav.digitalWorkforce'),
      icon: DigitalWorkforceIconUnselected,
      solidIcon: DigitalWorkforceIconSelected,
      to: "/digital-workforce",
      new: true,
      multiline: true,
    },
    {
      label: t('nav.devices'),
      icon: MonitorSmartphone,
      solidIcon: MonitorSmartphoneIcon,
      to: "/devices",
    },
    {
      label: t('nav.locations'),
      icon: Building2,
      solidIcon: Building2Icon,
      to: "/locations",
    },
    {
      label: t('nav.phoneSystem'),
      icon: Phone,
      solidIcon: PhoneIcon,
      to: "/phone-system",
    },
    {
      label: t('nav.jiveBilling'),
      icon: CreditCard,
      solidIcon: CreditCardIcon,
      to: "/jive-billing",
    },
    {
      label: t('nav.settings'),
      icon: SettingsIcon,
      solidIcon: Settings2,
      to: "/settings",
    },
  ];

  // Style constants
  const expandedWidth = 148;
  const collapsedWidth = 48;
  const navBtnHeight = 48;
  const marginLeft = 8;
  const marginRight = 7; // 8px minus 1px for border

  return (
    <nav
      className={`bg-black flex flex-col transition-all duration-200`}
      style={{
        width: "auto",
        minWidth: 0,
        maxWidth: "none",
        height: `calc(100vh - ${TOPBAR_HEIGHT}px)`,
        borderRight: "1px solid #000",
        boxSizing: "border-box",
        alignItems: "flex-start",
      }}
    >
      <div className="flex flex-col flex-1 gap-1 mt-2">
        {navItems.map((item) => {
          // Fix: active for all /people subroutes
          const active =
            item.to === "/"
              ? location.pathname === "/"
              : location.pathname === item.to || location.pathname.startsWith(item.to + "/");
          // Use solid icon for selected, line for unselected
          const Icon = active && item.solidIcon ? item.solidIcon : item.icon;
          return (
            <Link
              key={item.label}
              to={item.to}
              className={`relative my-0.5 transition-colors
                ${active
                  ? "bg-white"
                  : "bg-transparent hover:bg-[var(--goto-interactive-color-persistent-hover)]"
                }`}
              style={{
                minHeight: navBtnHeight,
                height: navBtnHeight,
                width: expanded ? expandedWidth : collapsedWidth,
                minWidth: expanded ? expandedWidth : collapsedWidth,
                maxWidth: expanded ? expandedWidth : collapsedWidth,
                marginLeft: expanded ? marginLeft : 0,
                marginRight: expanded ? marginRight : 0,
                boxSizing: "border-box",
                position: "relative",
                display: "grid",
                gridTemplateColumns: expanded ? "max-content auto" : "max-content",
                alignItems: "center",
                gap: "var(--goto-spacing-03)",
                paddingInline: "var(--goto-spacing-03)",
                font: "var(--goto-caption-medium)",
                width: "inherit",
                backgroundColor: active ? "#fff" : "rgba(0, 0, 0, 0)",
                borderRadius: "var(--goto-radius-medium)",
              }}
            >
              <div
                className={`flex items-center justify-center relative`}
                style={{
                  width: 32,
                  height: 32,
                  marginLeft: 0,
                  minWidth: 32,
                  minHeight: 32,
                }}
              >
                <Icon
                  className={`${active ? "text-blue-600" : "text-white"}`}
                  strokeWidth={active ? 2.2 : 1.7}
                  fill={active ? "currentColor" : "none"}
                  width={24}
                  height={24}
                  style={{ width: 24, height: 24 }}
                />
                {/* Show "New" label on icon in collapsed mode, absolutely positioned */}
                {item.new && !expanded && (
                  <span
                    className="absolute top-0.5 right-0.5 px-0.5 py-0.5 rounded border border-black/10 bg-yellow-300 text-black text-[8px] font-semibold leading-none z-10 pointer-events-none"
                    style={{
                      minWidth: 0,
                      minHeight: 0,
                    }}
                  >
                    New
                  </span>
                )}
              </div>
              {expanded && (
                <div className="flex items-center min-w-0 flex-1 relative" style={{height: 32}}>
                  <span
                    className={`${
                      active ? "text-blue-600" : "text-white"
                    } text-xs font-normal tracking-tight pr-2 ${
                      item.multiline
                        ? "whitespace-normal leading-tight"
                        : "whitespace-nowrap overflow-hidden text-ellipsis"
                    }`}
                    style={{
                      letterSpacing: "-0.01em",
                      maxWidth: item.multiline ? 70 : 90,
                      lineHeight: item.multiline ? "1.1" : "1.2",
                      display: "block",
                    }}
                  >
                    {item.label}
                  </span>
                  {/* Absolutely position "New" label so it doesn't affect text alignment */}
                  {item.new && (
                    <span
                      className="absolute right-0 top-1/2 -translate-y-1/2 px-0.5 py-0.5 rounded border border-black/10 bg-yellow-300 text-black text-[8px] font-semibold leading-none z-10 pointer-events-none"
                      style={{
                        minWidth: 0,
                        minHeight: 0,
                        marginLeft: 2,
                      }}
                    >
                      New
                    </span>
                  )}
                </div>
              )}
            </Link>
          );
        })}
        {/* Spacer to push collapse button to bottom */}
        <div className="flex-1" />
      </div>
      <button
        className="flex items-center mb-6 mx-2 rounded-2xl px-2 py-2 hover:bg-[var(--goto-interactive-color-persistent-hover)] transition-colors"
        onClick={() => setExpanded(!expanded)}
        style={{
          alignSelf: expanded ? "flex-start" : "center",
          width: expanded ? expandedWidth - 16 : collapsedWidth - 16,
          minWidth: expanded ? expandedWidth - 16 : collapsedWidth - 16,
          height: navBtnHeight,
          minHeight: navBtnHeight,
          paddingLeft: 0,
          paddingRight: 0,
        }}
      >
        <span className="flex items-center justify-center w-8 h-8">
          {expanded ? (
            <ChevronsLeft className="text-white w-6 h-6" />
          ) : (
            <ChevronsRight className="text-white w-6 h-6" />
          )}
        </span>
        {expanded && (
          <span className="ml-2 text-white font-medium text-base">
            {t('nav.collapse')}
          </span>
        )}
      </button>
    </nav>
  );
}