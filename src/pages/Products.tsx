import { useState } from "react";
import { InfoBanner } from "@/components/InfoBanner";
import { Phone, Video, Monitor, Wifi, Users } from "lucide-react";

const PRODUCTS = [
  {
    name: "GoTo Connect Standard Plus",
    description: "Voice software for phones with low usage.",
    licenses: { used: 43, total: 100, label: "43 in use" },
    capabilities: ["phone", "video", "monitor", "wifi", "users"],
    expanded: true,
  },
  {
    name: "GoTo Webinar Lite",
    description: "Easily host engaging events.",
    licenses: { used: 1, total: 5, label: "1/5" },
    capabilities: ["video", "monitor"],
    expanded: false,
  },
];

const CAPABILITY_ICONS: Record<
  string,
  { icon: React.ReactNode; color: string; label: string }
> = {
  phone: {
    icon: <Phone className="w-5 h-5" />,
    color: "bg-[#19a463]",
    label: "Phone",
  },
  video: {
    icon: <Video className="w-5 h-5" />,
    color: "bg-[#f7931d]",
    label: "Video",
  },
  monitor: {
    icon: <Monitor className="w-5 h-5" />,
    color: "bg-[#38649a]",
    label: "Monitor",
  },
  wifi: {
    icon: <Wifi className="w-5 h-5" />,
    color: "bg-[#3b82f6]",
    label: "WiFi",
  },
  users: {
    icon: <Users className="w-5 h-5" />,
    color: "bg-[#64748b]",
    label: "User Groups",
  },
};

function CapabilityIcon({ type }: { type: string }) {
  const cap = CAPABILITY_ICONS[type];
  if (!cap) return null;
  return (
    <span
      className={`inline-flex items-center justify-center rounded-md ${cap.color} mr-1`}
      style={{
        width: 20,
        height: 20,
        minWidth: 20,
        minHeight: 20,
      }}
      title={cap.label}
    >
      {cap.icon}
    </span>
  );
}

export default function Products() {
  const [showBanner, setShowBanner] = useState(true);

  return (
    <div className="flex flex-col min-h-0 min-w-0 h-full bg-white dark:bg-[#23272c]">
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
        {/* Product Table */}
        <div className="rounded-lg border overflow-hidden bg-white dark:bg-[#23272c] w-full" style={{ minWidth: 400, maxWidth: 900 }}>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left px-6 py-3 font-bold text-gray-900 bg-white">Name</th>
                <th className="text-left px-6 py-3 font-bold text-gray-900 bg-white">Licenses</th>
                <th className="text-left px-6 py-3 font-bold text-gray-900 bg-white">Capabilities</th>
              </tr>
            </thead>
            <tbody>
              {PRODUCTS.map((product, idx) => (
                <tr
                  key={product.name}
                  className={
                    idx === 0
                      ? "bg-gray-50 border-b border-gray-200"
                      : "border-b border-gray-100"
                  }
                >
                  {/* Name & description */}
                  <td className="px-6 py-3 align-top">
                    <div className="font-medium text-base text-black">{product.name}</div>
                    <div className="text-xs text-gray-500 mt-1">{product.description}</div>
                  </td>
                  {/* Licenses */}
                  <td className="px-6 py-3 align-top">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 min-w-[80px] max-w-[120px]">
                        <div className="w-full h-2 rounded-full bg-gray-200">
                          <div
                            className="h-2 rounded-full bg-blue-600 transition-all"
                            style={{
                              width: `${(product.licenses.used / product.licenses.total) * 100}%`,
                            }}
                          />
                        </div>
                      </div>
                      <span className="text-sm text-gray-900 font-medium ml-2">
                        {product.licenses.label}
                      </span>
                    </div>
                  </td>
                  {/* Capabilities */}
                  <td className="px-6 py-3 align-top">
                    <div className="flex items-center gap-1">
                      {product.capabilities.map((c) => (
                        <CapabilityIcon key={c} type={c} />
                      ))}
                      {idx === 0 && (
                        <span className="ml-2">
                          <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                            <path d="M7 8l3 3 3-3" stroke="#222" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}