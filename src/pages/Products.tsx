import { useState } from "react";
import { Info, ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAccount } from "@/context/AccountContext";
import { useDataCustomization } from "@/context/DataCustomizationContext";
import { productDetails, ProductLabel, Product } from "@/components/ProductLabel";
import { directExtensions } from "@/data/extensionUserLinkModel";
import { PHONE_NUMBERS } from "@/data/phoneNumbersModel";
import { DIAL_PLANS_MODEL } from "@/data/extensionsModel";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Helper function to classify phone numbers
function classifyPhoneNumbers(phoneNumbers: typeof PHONE_NUMBERS) {
  let international = 0;
  for (const pn of phoneNumbers) {
    const num = pn.number.replace(/[\s\-]/g, "");
    if (!num.startsWith("+1")) {
      international++;
    }
  }
  return { international };
}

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

export default function Products() {
  const [showBanner, setShowBanner] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const navigate = useNavigate();
  const { draftConfig } = useDataCustomization();
  const { data } = useAccount();

  const phoneNumberCounts = classifyPhoneNumbers(PHONE_NUMBERS);

  const SUMMARY = [
    { label: "users", value: data.users.length },
    { label: "direct\nextensions", value: directExtensions.length },
    {
      label: "phone numbers",
      value: PHONE_NUMBERS.length,
      sub: phoneNumberCounts.international > 0 ? `${phoneNumberCounts.international} international` : null
    },
    { label: "devices", value: 1 },
    { label: "dial plans", value: DIAL_PLANS_MODEL.length },
    { label: "emergency\nlocations", value: 1 },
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
      <div className="mx-auto flex flex-col h-full">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-4xl font-bold text-black">Your products</h1>
          <a href="#" className="text-sm text-blue-600 border border-gray-300 rounded-md px-3 py-1.5 hover:bg-gray-50 flex items-center">
            GoTo Admin quick start guide
            <ExternalLink className="w-4 h-4 ml-2" />
          </a>
        </div>

        {showBanner && (
          <div className="flex items-center gap-3 w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 mb-8 relative" role="status" aria-live="polite">
            <Info className="w-5 h-5 text-black flex-shrink-0" />
            <div className="text-sm text-gray-900 flex-1">
              <a href="#" className="underline font-medium text-black">Resolve</a> is managed from a separate account. Use the account selector to switch between your accounts.
            </div>
            <button
              type="button"
              onClick={() => setShowBanner(false)}
              className="p-1 rounded hover:bg-gray-200 focus:outline-none"
              aria-label="Close"
            >
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12" stroke="black" strokeWidth="2" strokeLinecap="round" /></svg>
            </button>
          </div>
        )}

        <div className="mb-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
            <h2 className="text-xl font-semibold text-black">GoTo Connect Summary</h2>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 text-sm text-blue-600 font-medium">
              <a href="#" className="hover:underline">Show system health</a>
              <a href="#" className="hover:underline">Order or port new numbers</a>
              <a href="#" className="hover:underline">Adjust system settings</a>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-6">
            {SUMMARY.map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <span className="text-4xl font-bold text-black">{item.value}</span>
                <div className="flex flex-col">
                  <span className="text-base text-gray-700 font-medium whitespace-pre-line leading-tight">{item.label}</span>
                  {item.sub && (
                    <span className="text-xs text-gray-500 font-normal mt-1">
                      {item.sub}
                    </span>
                  )}
                </div>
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
                                <ProductLabel product={addon} />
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

        <div className="bg-gray-50 rounded-lg px-8 py-8 flex flex-col items-center text-center mt-auto">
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