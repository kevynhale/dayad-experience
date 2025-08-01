import { useState } from "react";
import { InfoBanner } from "@/components/InfoBanner";
import { Phone, Video, ChevronDown } from "lucide-react";
import {
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import { useNavigate } from "react-router-dom";
import { USERS } from "./Users"; // Import USERS array

// Custom Attendant Console Icon: phone with menu overlay
function AttendantConsoleIcon() {
  return (
    <span className="relative inline-flex items-center justify-center w-8 h-8">
      <Phone className="w-5 h-5 text-white" />
      {/* Menu/grid overlay in top right */}
      <svg
        width="13"
        height="13"
        viewBox="0 0 13 13"
        className="absolute right-0.5 top-0.5"
        style={{ zIndex: 2 }}
      >
        <rect x="0" y="0" width="3" height="3" rx="0.7" fill="#fff" opacity="0.85" />
        <rect x="5" y="0" width="3" height="3" rx="0.7" fill="#fff" opacity="0.85" />
        <rect x="10" y="0" width="3" height="3" rx="0.7" fill="#fff" opacity="0.85" />
        <rect x="0" y="5" width="3" height="3" rx="0.7" fill="#fff" opacity="0.85" />
        <rect x="5" y="5" width="3" height="3" rx="0.7" fill="#fff" opacity="0.85" />
        <rect x="10" y="5" width="3" height="3" rx="0.7" fill="#fff" opacity="0.85" />
      </svg>
    </span>
  );
}

// Custom Customer Engagement Icon to match screenshot
function CustomerEngagementIcon() {
  return (
    <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg" style={{ background: "#3bcbfa" }}>
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <g>
          <circle cx="11" cy="11" r="1.5" fill="#fff"/>
          <path d="M7.8 11a3.2 3.2 0 0 1 6.4 0" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
          <path d="M5.5 11a5.5 5.5 0 0 1 11 0" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
        </g>
      </svg>
    </span>
  );
}

const PRODUCT_ROWS = [
  {
    name: "GoTo Connect Standard Plus",
    description: "Voice software for phones with low usage.",
    licenses: { used: 43, total: 43, text: "43 in use" },
    capabilities: [
      {
        icon: Phone,
        color: "bg-[#19a463]",
        label: "Phone",
        tooltip: "Phone",
      },
      {
        icon: Video,
        color: "bg-[#f7931d]",
        label: "Meetings",
        tooltip: "Meetings",
      },
      {
        icon: CustomerEngagementIcon,
        color: "",
        label: "Customer engagement",
        tooltip: "Customer engagement",
        isCustomerEngagement: true,
      },
      {
        icon: AttendantConsoleIcon,
        color: "bg-[#38649a]",
        label: "Attendant Console",
        tooltip: "Attendant Console",
        isAttendant: true,
      },
    ],
    showDropdown: true,
  },
  {
    name: "GoTo Webinar Lite",
    description: "Easily host engaging events.",
    licenses: { used: 1, total: 5, text: "1/5" },
    capabilities: [
      { icon: Video, color: "bg-[#f7931d]", label: "Video", tooltip: "Video" },
      { icon: CustomerEngagementIcon, color: "", label: "Monitor", tooltip: "Monitor", isCustomerEngagement: true },
    ],
    showDropdown: false,
  },
];

function LicenseBar({ used, total }: { used: number; total: number }) {
  const percent = total === 0 ? 0 : Math.min(100, (used / total) * 100);
  return (
    <div className="flex items-center gap-2 min-w-[120px]">
      <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-2 bg-blue-600 rounded-full transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

// Metrics data (users count is dynamic)
const METRICS = [
  { label: "users", value: USERS.length, to: "/people/users" },
  { label: "direct extensions", value: 120 },
  {
    label: "phone numbers",
    value: 3,
    breakdown: [
      { label: "standard", value: 1 },
      { label: "international", value: 1 },
      { label: "toll-free", value: 1 },
    ],
  },
  { label: "devices", value: 87 },
  { label: "dial plans", value: 12 },
  { label: "emergency locations", value: 8 },
];

// Sticky Add-ons Banner with horizontal padding
function AddonsBanner() {
  const navigate = useNavigate();
  return (
    <div
      className="w-full flex justify-center px-4 md:px-8"
      style={{
        position: "sticky",
        bottom: 0,
        left: 0,
        zIndex: 20,
        background: "transparent",
        pointerEvents: "auto",
      }}
    >
      <div className="w-full max-w-6xl mx-auto my-0">
        <div className="bg-[#fafafa] border border-transparent rounded-lg shadow-none px-6 py-7 mt-6 mb-4 flex flex-col items-center text-center">
          <div className="flex items-center justify-center mb-2">
            <span className="text-2xl font-bold text-black mr-3">
              Boost your products with add-ons!
            </span>
            <span className="inline-block text-xs font-bold bg-yellow-300 text-black rounded px-2 py-1 ml-1 align-middle" style={{lineHeight: "1.1"}}>
              Updated
            </span>
          </div>
          <div className="text-base text-black mb-4">
            Explore powerful features <span className="font-semibold">included in your current plan</span> or browse new add-ons.
          </div>
          <button
            className="bg-black text-white rounded px-6 py-2 text-base font-medium hover:bg-gray-900 transition"
            onClick={() => navigate("/addons")}
            type="button"
          >
            Add-ons
          </button>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ metric, onClick }: { metric: any; onClick: () => void }) {
  const isUsers = metric.label === "users";
  const clickable = !!metric.to;
  const hasBreakdown = metric.label === "phone numbers" && metric.breakdown;

  // Fixed height for all metric cards
  const cardHeight = 110;

  return (
    <button
      type="button"
      tabIndex={0}
      onClick={onClick}
      className={`
        flex-shrink-0 min-w-[180px] max-w-[220px] rounded-lg transition
        px-4 py-3 text-left
        group relative
        ${clickable ? "cursor-pointer" : "cursor-default"}
        bg-white dark:bg-[#23272c]
        outline-none
      `}
      style={{
        border: "none",
        height: cardHeight,
        minHeight: cardHeight,
        maxHeight: cardHeight,
        position: "relative",
        overflow: "hidden",
        boxSizing: "border-box",
      }}
    >
      <div className="flex flex-col items-start justify-start h-full">
        <div className="text-4xl font-bold leading-tight text-black dark:text-white group-hover:text-[#316be8] group-focus:text-[#316be8] transition-colors">
          {metric.value}
        </div>
        <div className="text-base font-medium text-gray-600 dark:text-gray-300 group-hover:text-[#316be8] group-focus:text-[#316be8] transition-colors">
          {metric.label}
        </div>
        {/* Empty space to push breakdown to bottom */}
        <div className="flex-1" />
        {hasBreakdown && (
          <div
            className="absolute left-4 right-4 bottom-3 text-sm text-gray-500 dark:text-gray-400 font-normal leading-tight group-hover:text-[#316be8] group-focus:text-[#316be8] transition-colors"
            style={{ pointerEvents: "none" }}
          >
            {metric.breakdown.map((b: any) => (
              <div key={b.label}>
                {b.value} {b.label}
              </div>
            ))}
          </div>
        )}
      </div>
    </button>
  );
}

export default function Products() {
  const [showBanner, setShowBanner] = useState(true);
  const navigate = useNavigate();

  return (
    <TooltipProvider>
      <div className="flex flex-col min-h-0 min-w-0 h-full bg-white dark:bg-[#23272c] relative">
        {/* Header */}
        <div className="flex flex-col gap-0 px-6 pt-8 pb-2 bg-transparent z-10" style={{ maxWidth: "100vw" }}>
          <div className="flex items-center justify-between mb-4 gap-4 flex-wrap max-w-full">
            <h1 className="text-3xl font-bold text-black dark:text-white">Your products</h1>
          </div>
          {/* Info banner */}
          {showBanner && (
            <InfoBanner onClose={() => setShowBanner(false)}>
              <a
                href="#"
                className="text-black font-semibold underline hover:opacity-80"
              >
                Resolve
              </a>{" "}
              is managed from another account.
            </InfoBanner>
          )}
        </div>
        {/* Main content */}
        <div className="flex flex-col flex-1 min-h-0 px-6 pb-6 min-w-0">
          {/* GoTo Connect Summary */}
          <h2 className="text-xl font-semibold mb-4 mt-2 text-black dark:text-white">GoTo Connect Summary</h2>
          {/* Metrics */}
          <div className="flex flex-row flex-nowrap gap-x-6 mb-8 overflow-x-auto pb-2">
            {METRICS.map((metric) => (
              <MetricCard
                key={metric.label}
                metric={metric}
                onClick={() => {
                  if (metric.label === "users" && metric.to) {
                    navigate(metric.to);
                  }
                }}
              />
            ))}
          </div>
          {/* Product Table */}
          <div className="w-full overflow-hidden bg-white dark:bg-[#23272c] max-w-full" style={{ minWidth: 400 }}>
            <table className="w-full text-sm" style={{ minWidth: 700 }}>
              <thead>
                <tr className="border-b border-gray-200 dark:border-[#23272c]">
                  <th className="text-left font-bold py-3 px-4 bg-white dark:bg-[#23272c]">Name</th>
                  <th className="text-left font-bold py-3 px-4 bg-white dark:bg-[#23272c]">Licenses</th>
                  <th className="text-left font-bold py-3 px-4 bg-white dark:bg-[#23272c]">Capabilities</th>
                </tr>
              </thead>
              <tbody>
                {PRODUCT_ROWS.map((row) => (
                  <tr
                    key={row.name}
                    className={
                      "border-b last:border-b-0 border-gray-200 dark:border-[#23272c] transition-colors " +
                      "hover:bg-gray-100 dark:hover:bg-[#23272c]"
                    }
                  >
                    {/* Name & description */}
                    <td className="py-3 px-4 align-top min-w-[220px]">
                      <div className="font-medium text-base text-black dark:text-white">{row.name}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-300 mt-0.5">{row.description}</div>
                    </td>
                    {/* Licenses */}
                    <td className="py-3 px-4 align-middle min-w-[180px]">
                      <div className="flex items-center gap-3">
                        <LicenseBar used={row.licenses.used} total={row.licenses.total} />
                        <span className="text-base text-gray-700 dark:text-gray-200 font-medium">{row.licenses.text}</span>
                      </div>
                    </td>
                    {/* Capabilities */}
                    <td className="py-3 px-4 align-middle min-w-[180px]">
                      <div className="flex items-center gap-2">
                        {row.capabilities.map((cap, i) => {
                          const IconComp = cap.icon;
                          // Attendant Console
                          if (cap.isAttendant) {
                            return (
                              <Tooltip key={cap.label}>
                                <TooltipTrigger asChild>
                                  <span
                                    className={`inline-flex items-center justify-center w-8 h-8 rounded ${cap.color}`}
                                    title={cap.label}
                                    style={{ cursor: "default" }}
                                  >
                                    <IconComp />
                                  </span>
                                </TooltipTrigger>
                                <TooltipContent side="bottom" className="bg-black text-white rounded px-3 py-1.5 text-base font-normal">
                                  {cap.tooltip}
                                </TooltipContent>
                              </Tooltip>
                            );
                          }
                          // Customer Engagement (custom icon, no color class)
                          if (cap.isCustomerEngagement) {
                            return (
                              <Tooltip key={cap.label + i}>
                                <TooltipTrigger asChild>
                                  <span
                                    className="inline-flex items-center justify-center"
                                    style={{ cursor: "default" }}
                                    title={cap.label}
                                  >
                                    <IconComp />
                                  </span>
                                </TooltipTrigger>
                                <TooltipContent side="bottom" className="bg-black text-white rounded px-3 py-1.5 text-base font-normal">
                                  {cap.tooltip}
                                </TooltipContent>
                              </Tooltip>
                            );
                          }
                          // Default (Phone, Meetings, etc)
                          return (
                            <Tooltip key={cap.label + i}>
                              <TooltipTrigger asChild>
                                <span
                                  className={`inline-flex items-center justify-center w-8 h-8 rounded ${cap.color}`}
                                  title={cap.label}
                                  style={{ cursor: "default" }}
                                >
                                  <IconComp className="w-5 h-5 text-white" />
                                </span>
                              </TooltipTrigger>
                              <TooltipContent side="bottom" className="bg-black text-white rounded px-3 py-1.5 text-base font-normal">
                                {cap.tooltip}
                              </TooltipContent>
                            </Tooltip>
                          );
                        })}
                        {row.showDropdown && (
                          <ChevronDown className="w-5 h-5 text-gray-700 ml-2" />
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        {/* Sticky Add-ons Banner with horizontal padding */}
        <AddonsBanner />
      </div>
    </TooltipProvider>
  );
}

// Export USERS for use in Products page
export { USERS } from "./Users";