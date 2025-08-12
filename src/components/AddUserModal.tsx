import React from "react";
import { X, ChevronUp, ChevronDown } from "lucide-react";

const PRODUCTS = [
  {
    name: "GoTo Connect Standard",
    description: "Unified phone and meeting software.",
    licensesUsed: 211,
    licensesTotal: 250,
    capabilities: [
      { icon: "phone", color: "#4CAF50", label: "Phone" },
      { icon: "video", color: "#FF9800", label: "Meetings" },
      { icon: "console", color: "#3F51B5", label: "Attendant console" },
    ],
    features: [
      {
        name: "Phone",
        description: "Cloud calls on any device.",
        licensesUsed: 211,
        icon: "phone",
        color: "#4CAF50",
      },
      {
        name: "Meetings",
        description: "Online meetings on any device.",
        licensesUsed: 101,
        icon: "video",
        color: "#FF9800",
      },
      {
        name: "Attendant console",
        description: "Call management in one simple view",
        licensesUsed: 25,
        licensesTotal: 250,
        icon: "console",
        color: "#3F51B5",
      },
    ],
  },
];

function CapabilityIcon({ icon, color }: { icon: string; color: string }) {
  if (icon === "phone") {
    return (
      <span className="inline-flex items-center justify-center rounded bg-[#4CAF50] w-7 h-7 mr-1">
        <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.72 19.72 0 0 1 3.08 4.18 2 2 0 0 1 5 2h3a2 2 0 0 1 2 1.72c.13 1.05.37 2.07.72 3.06a2 2 0 0 1-.45 2.11l-1.27 1.27a16 16 0 0 0 6.29 6.29l1.27-1.27a2 2 0 0 1 2.11-.45c.99.35 2.01.59 3.06.72A2 2 0 0 1 22 16.92z" stroke="#fff" strokeWidth="2" />
        </svg>
      </span>
    );
  }
  if (icon === "video") {
    return (
      <span className="inline-flex items-center justify-center rounded bg-[#FF9800] w-7 h-7 mr-1">
        <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
          <rect x="2" y="7" width="15" height="10" rx="2" stroke="#fff" strokeWidth="2"/>
          <path d="M17 9l4-2v10l-4-2" stroke="#fff" strokeWidth="2"/>
        </svg>
      </span>
    );
  }
  if (icon === "console") {
    return (
      <span className="inline-flex items-center justify-center rounded bg-[#3F51B5] w-7 h-7 mr-1">
        <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
          <rect x="3" y="3" width="18" height="18" rx="2" stroke="#fff" strokeWidth="2"/>
          <path d="M7 9l5 5-5 5" stroke="#fff" strokeWidth="2"/>
        </svg>
      </span>
    );
  }
  return null;
}

export function AddUserModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [expanded, setExpanded] = React.useState(true);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[120] flex flex-col bg-white" style={{ minHeight: "100vh", minWidth: "100vw" }}>
      {/* Header */}
      <div className="flex items-center h-16 px-8 border-b border-gray-200">
        <h2 className="text-2xl font-semibold">Add users</h2>
        <button
          className="ml-auto p-2 rounded hover:bg-gray-100"
          aria-label="Close"
          onClick={onClose}
        >
          <X className="w-6 h-6 text-black" />
        </button>
      </div>
      {/* Progress bar */}
      <div className="w-full h-2 bg-gray-100">
        <div className="h-2 bg-black transition-all" style={{ width: "25%" }} />
      </div>
      {/* Main content */}
      <div className="flex-1 overflow-auto px-8 py-8">
        <h1 className="text-3xl font-bold mb-2">1. Select products <span className="font-normal text-gray-500">(optional)</span></h1>
        <div className="text-lg text-gray-700 mb-8">
          Select products for the people you want to invite. For different products and settings, invite users separately.
        </div>
        {/* Table */}
        <div className="border-t border-gray-200">
          <div className="flex items-center text-gray-500 text-base font-medium py-4 px-2" style={{ borderBottom: "1px solid #e5e7eb" }}>
            <div className="w-1/2 pl-2">Full name</div>
            <div className="w-1/4 text-left">Licenses</div>
            <div className="w-1/4 text-left">Capabilities</div>
          </div>
          {/* Product row */}
          <div className="flex flex-col">
            <div className="flex items-center py-4 px-2 border-b border-gray-200 group">
              <input type="checkbox" className="w-5 h-5 mr-4" />
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-lg text-black">GoTo Connect Standard</div>
                <div className="text-gray-500 text-base">Unified phone and meeting software.</div>
              </div>
              <div className="w-1/4 flex items-center">
                <div className="flex-1 mr-3">
                  <div className="w-full h-3 bg-gray-200 rounded-full">
                    <div className="h-3 bg-blue-600 rounded-full" style={{ width: "80%" }} />
                  </div>
                </div>
                <span className="text-base text-gray-700 font-medium">211 in use</span>
              </div>
              <div className="w-1/4 flex items-center gap-2">
                <CapabilityIcon icon="phone" color="#4CAF50" />
                <CapabilityIcon icon="video" color="#FF9800" />
                <CapabilityIcon icon="console" color="#3F51B5" />
                <button
                  className="ml-2 p-1 rounded hover:bg-gray-100"
                  aria-label={expanded ? "Collapse" : "Expand"}
                  onClick={() => setExpanded((v) => !v)}
                  type="button"
                >
                  {expanded ? (
                    <ChevronUp className="w-5 h-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500" />
                  )}
                </button>
              </div>
            </div>
            {/* Features (expandable) */}
            {expanded && (
              <div className="pl-12 pr-2 pb-2">
                {/* Phone */}
                <div className="flex items-center py-2">
                  <input type="checkbox" className="w-5 h-5 mr-4" />
                  <CapabilityIcon icon="phone" color="#4CAF50" />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-base text-black">Phone</div>
                    <div className="text-gray-500 text-base">Cloud calls on any device.</div>
                    <div className="text-gray-400 text-sm">Licenses in use: 211</div>
                  </div>
                </div>
                {/* Meetings */}
                <div className="flex items-center py-2">
                  <input type="checkbox" className="w-5 h-5 mr-4" />
                  <CapabilityIcon icon="video" color="#FF9800" />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-base text-black">Meetings</div>
                    <div className="text-gray-500 text-base">Online meetings on any device.</div>
                    <div className="text-gray-400 text-sm">Licenses in use: 101</div>
                  </div>
                </div>
                {/* Attendant console */}
                <div className="flex items-center py-2">
                  <input type="checkbox" className="w-5 h-5 mr-4" />
                  <CapabilityIcon icon="console" color="#3F51B5" />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-base text-black">Attendant console</div>
                    <div className="text-gray-500 text-base">Call management in one simple view</div>
                    <div className="text-gray-400 text-sm">Licenses: 25/250</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Sticky footer */}
      <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-end items-center px-8 py-4 z-10">
        <button
          className="bg-black text-white rounded px-6 py-2 text-lg font-medium hover:bg-gray-900"
          type="button"
        >
          Next
        </button>
      </div>
    </div>
  );
}