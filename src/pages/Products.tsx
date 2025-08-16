import { useState } from "react";
import { Info, Phone, Video, Monitor, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { useAccount } from "@/context/AccountContext";
import { useDataCustomization } from "@/context/DataCustomizationContext";
import { productDetails, ProductLabel, Product } from "@/components/ProductLabel";
import { directExtensions } from "@/data/extensionUserLinkModel";
import { PHONE_NUMBERS } from "@/data/phoneNumbersModel";
import { DIAL_PLANS_MODEL } from "@/data/extensionsModel";

const CAPABILITY_ICONS: Record<string, JSX.Element> = {
  phone: (
    <span className="inline-flex items-center justify-center rounded bg-[#19a463] w-8 h-8 mr-1">
      <Phone className="w-5 h-5 text-white" />
    </span>
  ),
  video: (
    <span className="inline-flex items-center justify-center rounded bg-[#f7931d] w-8 h-8 mr-1">
      <Video className="w-5 h-5 text-white" />
    </span>
  ),
  monitor: (
    <span className="inline-flex items-center justify-center rounded bg-[#38649a] w-8 h-8 mr-1">
      <Monitor className="w-5 h-5 text-white" />
    </span>
  ),
  call: (
    <span className="inline-flex items-center justify-center rounded bg-[#5b6bfa] w-8 h-8 mr-1">
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
        <rect width="20" height="20" rx="4" fill="#5b6bfa"/>
        <path d="M7 8.5C7 12.09 9.91 15 13.5 15H15V13.5C15 13.22 14.78 13 14.5 13H13.5C12.12 13 11 11.88 11 10.5V9.5C11 9.22 10.78 9 10.5 9H9C8.72 9 8.5 8.78 8.5 8.5V7H7V8.5Z" fill="white"/>
      </svg>
    </span>
  ),
};

function LicenseBar({ used, total }: { used: number; total: number }) {
  const percent = total === 0 ? 0 : Math.min(100, (used / total) * 100);
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-2 bg-gray-200 rounded-full mr-2 min-w-[80px] max-w-[180px]">
        <div
          className="h-2 rounded-full bg-blue-600 transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>
      <span className="text-base text-black font-medium">{used}{total > 0 ? ` in use` : ""}</span>
    </div>
  );
}

// Helper to classify phone numbers
function classifyPhoneNumbers(phoneNumbers: typeof PHONE_NUMBERS) {
  const tollFreeAreaCodes = [
    "800", "833", "844", "855", "866", "877", "888"
  ];
  let standard = 0;
  let tollFree = 0;
  let international = 0;

  for (const pn of phoneNumbers) {
    const num = pn.number.replace(/[\s\-]/g, "");
    if (num.startsWith("+1")) {
      let area = "";
      const match = pn.number.match(/^\+1\s*(\d{3})/);
      if (match) {
        area = match[1];
      } else {
        area = num.slice(2, 5);
      }
      if (tollFreeAreaCodes.includes(area)) {
        tollFree++;
      } else {
        standard++;
      }
    } else {
      international++;
    }
  }
  return { standard, tollFree, international };
}

export default function Products() {
  const [showBanner, setShowBanner] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const navigate = useNavigate();
  const { draftConfig } = useDataCustomization();
  const { data } = useAccount();

  const phoneNumberCounts = classifyPhoneNumbers(PHONE_NUMBERS);

  const SUMMARY = [
    { label: "users", value: data.users.length },
    { label: "direct extensions", value: directExtensions.length },
    {
      label: "phone numbers",
      value: PHONE_NUMBERS.length,
      sub: [
        `${phoneNumberCounts.standard} standard`,
        `${phoneNumberCounts.international} international`,
        `${phoneNumberCounts.tollFree} toll-free`
      ]
    },
    { label: "devices", value: 87 },
    { label: "dial plans", value: DIAL_PLANS_MODEL.length },
    { label: "emergency locations", value: 8 },
  ];

  const { addons } = draftConfig;

  const capabilities: Product[] = [];
  if (addons.phone) capabilities.push("Phone");
  if (addons.customerEngagementTier === 'standard') capabilities.push("Customer Engagement Standard");
  if (addons.customerEngagementTier === 'pro') capabilities.push("Customer Engagement Pro");
  if (addons.customerEngagementTier === 'contactCenter') capabilities.push("Contact Center Complete");
  if (addons.meetings) capabilities.push("Meetings");
  if (addons.webinars) capabilities.push("GoTo Webinar");
  if (addons.attendantConsole) capabilities.push("Attendant Console");

  const addonList: Product[] = [];
  if (addons.advancedAnalytics) addonList.push("Advanced Reporting and Analytics");
  if (addons.aiReceptionist) addonList.push("AI Receptionist");
  if (addons.integrationsEnabled) {
    if (addons.integrations === 'Automotive') {
      addonList.push("Automotive Integrations");
    } else {
      addonList.push("Integrations");
    }
  }

  const capabilityCounts = capabilities.reduce((acc, cap) => {
    acc[cap] = data.users.filter(user => user.capabilities.includes(cap)).length;
    return acc;
  }, {} as Record<Product, number>);

  const addonCounts = addonList.reduce((acc, addon) => {
    acc[addon] = data.users.filter(user => user.capabilities.includes(addon)).length;
    return acc;
  }, {} as Record<Product, number>);

  const totalLicensesUsed = data.users.filter(user => user.capabilities.length > 0).length;

  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto">
        {showBanner && (
          <div className="flex items-center gap-3 w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 mb-6 relative" role="status" aria-live="polite">
            <Info className="w-5 h-5 text-black flex-shrink-0" />
            <div className="text-sm text-gray-900 flex-1">
              <a href="#" className="underline font-medium text-black">Resolve</a> is managed from another account.
            </div>
            <button
              type="button"
              onClick={() => setShowBanner(false)}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded hover:bg-gray-200 focus:outline-none"
              aria-label="Close"
            >
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12" stroke="black" strokeWidth="2" strokeLinecap="round" /></svg>
            </button>
          </div>
        )}

        <h1 className="text-3xl font-bold mb-8">Your products</h1>

        <div className="mb-10">
          <h2 className="text-xl font-semibold mb-6">GoTo Connect Summary</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
            {SUMMARY.map((item) => (
              <div key={item.label} className="flex flex-col items-start">
                <span className="text-3xl font-bold text-black">{item.value}</span>
                <span className="text-base text-gray-700 font-medium">{item.label}</span>
                {item.sub && (
                  <span className="text-xs text-gray-500 font-normal mt-1" style={{ fontWeight: 400 }}>
                    {(item.sub as string[]).map((s, idx) => (
                      <div key={idx}>{s}</div>
                    ))}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mb-10">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left font-semibold text-xs py-4 px-6 bg-white text-gray-500" style={{ fontSize: '12px' }}>Name</th>
                <th className="text-left font-semibold text-xs py-4 px-6 bg-white text-gray-500" style={{ fontSize: '12px' }}>Licenses</th>
                <th className="text-left font-semibold text-xs py-4 px-6 bg-white text-gray-500" style={{ fontSize: '12px' }}>Capabilities</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="py-4 px-6 align-top min-w-[220px]">
                  <div className="flex flex-col">
                    <span className="text-base text-black">{draftConfig.licenseName}</span>
                    <span className="text-gray-500 text-sm">Unified phone and meeting software.</span>
                  </div>
                </td>
                <td className="py-4 px-6 align-top min-w-[180px]">
                  <LicenseBar used={totalLicensesUsed} total={data.users.length} />
                </td>
                <td className="py-4 px-6 align-top min-w-[180px]">
                  <div className="flex items-center gap-2">
                    {capabilities.map(c => {
                      const details = productDetails[c];
                      const Icon = details.icon;
                      return (
                        <span key={c} className="inline-flex items-center justify-center rounded w-6 h-6" style={{ backgroundColor: details.color }}>
                          <Icon className="w-4 h-4 text-white" />
                        </span>
                      );
                    })}
                    <button onClick={() => setExpanded(!expanded)} className="ml-2">
                      {expanded ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
                    </button>
                  </div>
                </td>
              </tr>
              {expanded && (
                <tr>
                  <td colSpan={3} className="px-6 pb-4">
                    <div className="pl-10">
                      {capabilities.map(c => (
                        <div key={c} className="flex items-center justify-between py-2">
                          <ProductLabel product={c} inUseCount={capabilityCounts[c]} />
                        </div>
                      ))}
                      {addonList.length > 0 && (
                        <>
                          <div className="text-sm font-semibold my-2">Add-ons</div>
                          <div className="flex flex-wrap gap-4">
                            {addonList.map(addon => (
                              <div key={addon} className="bg-gray-50 p-3 rounded-md">
                                <ProductLabel product={addon} inUseCount={addonCounts[addon]} />
                              </div>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-lg px-8 py-8 flex flex-col items-center text-center">
          <div className="text-2xl font-bold mb-2">
            Boost your products with add-ons!{" "}
            <Badge className="ml-2 bg-yellow-300 text-black font-bold px-2 py-1 rounded text-xs align-middle" variant="secondary">
              Updated
            </Badge>
          </div>
          <div className="text-base text-gray-800 mb-6">
            Explore powerful features <span className="font-semibold">included in your current plan</span> or browse new add-ons.
          </div>
          <Button
            className="bg-black text-white hover:bg-gray-900 rounded px-6 py-2 text-base font-semibold"
            onClick={() => navigate("/addons")}
          >
            Add-ons
          </Button>
        </div>
      </div>
    </div>
  );
}