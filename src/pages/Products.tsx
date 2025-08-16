import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { useDataCustomization } from "@/context/DataCustomizationContext";
import { productDetails, Product } from "@/components/ProductLabel";
import { faker } from "@faker-js/faker";

const keyToProductMap: Record<string, Product | null> = {
  phone: "Phone",
  meetings: "Meetings",
  webinars: "GoTo Webinar",
  customerEngagementStandard: "Customer Engagement Standard",
  customerEngagementPro: "Customer Engagement Pro",
  contactCenterComplete: "Contact Center Complete",
  advancedAnalytics: "Advanced Reporting and Analytics",
  aiReceptionist: "AI Receptionist",
  integrations: "Integrations",
  automotiveIntegrations: "Automotive Integrations",
  attendantConsole: "Attendant Console",
};

const AddonCard = ({ productKey }: { productKey: string }) => {
  const product = keyToProductMap[productKey];
  if (!product) return null;
  const details = productDetails[product];
  if (!details) return null;
  const Icon = details.icon;

  return (
    <div className="bg-gray-100 border border-gray-200 rounded-lg p-4 flex items-center gap-3">
      <div
        className="w-8 h-8 rounded-md flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: details.color }}
      >
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div>
        <div className="font-semibold text-sm">{details.title}</div>
        <div className="text-xs text-gray-500">{details.description}</div>
      </div>
    </div>
  );
};

export default function Products() {
  const [isExpanded, setIsExpanded] = useState(false);
  const navigate = useNavigate();
  const { draftConfig } = useDataCustomization();

  const usedLicenses = faker.number.int({ min: 5, max: 20 });
  const totalLicenses = usedLicenses + faker.number.int({ min: 5, max: 15 });
  const percent = (usedLicenses / totalLicenses) * 100;

  const capabilities = {
    phone: draftConfig.addons.phone,
    meetings: draftConfig.addons.meetings,
    webinars: draftConfig.addons.webinars,
    customerEngagementStandard: draftConfig.addons.customerEngagementStandard,
    customerEngagementPro: draftConfig.addons.customerEngagementPro,
    contactCenterComplete: draftConfig.addons.contactCenterComplete,
  };

  const addOns = {
    advancedAnalytics: draftConfig.addons.advancedAnalytics,
    aiReceptionist: draftConfig.addons.aiReceptionist,
    integrations: draftConfig.addons.integrationsEnabled && draftConfig.addons.integrations === 'Standard',
    automotiveIntegrations: draftConfig.addons.integrationsEnabled && draftConfig.addons.integrations === 'Automotive',
    attendantConsole: draftConfig.addons.attendantConsole,
  };

  const enabledCapabilities = Object.entries(capabilities)
    .filter(([, enabled]) => enabled)
    .map(([key]) => key);

  const enabledAddOns = Object.entries(addOns)
    .filter(([, enabled]) => enabled)
    .map(([key]) => key);

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Your products</h1>

      <div className="bg-white border border-gray-200 rounded-lg overflow-x-auto">
        <table className="w-full text-sm min-w-[800px]">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left font-bold py-4 px-6 bg-white text-black text-base w-1/3">Name</th>
              <th className="text-left font-bold py-4 px-6 bg-white text-black text-base w-1/3">Licenses</th>
              <th className="text-left font-bold py-4 px-6 bg-white text-black text-base w-1/3">Capabilities</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b last:border-b-0 border-gray-100">
              <td className="py-4 px-6 align-middle">
                <div className="flex flex-col">
                  <span className="font-semibold text-base text-black">{draftConfig.licenseName}</span>
                  <span className="text-gray-500 text-sm">Unified phone and meeting software.</span>
                </div>
              </td>
              <td className="py-4 px-6 align-middle">
                <div className="flex items-center gap-2">
                  <div className="w-full h-2 bg-gray-200 rounded-full max-w-[180px]">
                    <div
                      className="h-2 rounded-full bg-blue-600"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                  <span className="text-base text-black font-medium">{usedLicenses} in use</span>
                </div>
              </td>
              <td className="py-4 px-6 align-middle">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {enabledCapabilities.map((key) => {
                      const product = keyToProductMap[key];
                      if (!product) return null;
                      const details = productDetails[product];
                      if (!details) return null;
                      const Icon = details.icon;
                      return (
                        <span key={key} className="inline-flex items-center justify-center rounded w-8 h-8" style={{ backgroundColor: details.color }}>
                          <Icon className="w-5 h-5 text-white" />
                        </span>
                      );
                    })}
                  </div>
                  <button onClick={() => setIsExpanded(!isExpanded)} className="p-1 rounded-full hover:bg-gray-100">
                    {isExpanded ? <ChevronUp className="w-5 h-5 text-gray-500" /> : <ChevronDown className="w-5 h-5 text-gray-500" />}
                  </button>
                </div>
              </td>
            </tr>
            {isExpanded && (
              <tr>
                <td colSpan={3} className="p-6 bg-gray-50">
                  <div className="space-y-4 mb-6">
                    {enabledCapabilities.map((key) => {
                      const product = keyToProductMap[key];
                      if (!product) return null;
                      const details = productDetails[product];
                      if (!details) return null;
                      const Icon = details.icon;
                      const count = key === 'phone' ? usedLicenses : faker.number.int({ min: 0, max: usedLicenses });
                      return (
                        <div key={key} className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-md flex items-center justify-center flex-shrink-0" style={{ backgroundColor: details.color }}>
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <div className="font-semibold text-sm">{details.title} ({count} in use)</div>
                            <div className="text-xs text-gray-500">{details.description}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  {enabledAddOns.length > 0 && (
                    <>
                      <h3 className="text-sm font-semibold mb-4">Add-ons</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {enabledAddOns.map((key) => (
                          <AddonCard key={key} productKey={key} />
                        ))}
                      </div>
                    </>
                  )}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="bg-gray-50 border border-gray-200 rounded-lg px-8 py-8 flex flex-col items-center text-center mt-10">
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
  );
}