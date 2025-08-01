import { useParams, Link, useNavigate } from "react-router-dom";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, ExternalLink, Edit2 } from "lucide-react";
import React from "react";

// Mock data for demo
const MOCK_NUMBERS = [
  {
    id: 1,
    number: "+1 450 912 6630",
    name: "+14509126630",
    callerId: "-",
    billingGroup: "Primary",
    account: "Honest Don's Used Cars",
    accountUrl: "#",
    dialPlan: "0432: Renes testing",
    dialPlanUrl: "#",
  },
  {
    id: 2,
    number: "+1 801 341 9935",
    name: "+18013419935",
    callerId: "Honest Don's",
    billingGroup: "Primary",
    account: "Honest Don's Used Cars",
    accountUrl: "#",
    dialPlan: "0409: Moses Test Queue",
    dialPlanUrl: "#",
  },
  // ...add more as needed
];

function getNumberById(id: number) {
  return MOCK_NUMBERS.find((n) => n.id === id);
}

export default function PhoneNumberDetail() {
  const { id } = useParams<{ id: string }>();
  const numberId = Number(id);
  const number = getNumberById(numberId);
  const navigate = useNavigate();

  // For prev/next navigation
  const sorted = MOCK_NUMBERS.sort((a, b) => a.id - b.id);
  const idx = sorted.findIndex((n) => n.id === numberId);
  const prev = idx > 0 ? sorted[idx - 1] : null;
  const next = idx < sorted.length - 1 ? sorted[idx + 1] : null;

  if (!number) {
    return (
      <div className="p-8">
        <div className="text-lg text-gray-500">Phone number not found.</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full min-h-0 w-full">
      {/* Breadcrumb */}
      <div className="flex items-center text-sm text-gray-500 px-8 pt-8 pb-2 gap-2">
        <Link to="/phone-system" className="hover:underline text-gray-500">Phone system</Link>
        <span>/</span>
        <Link to="/phone-system/phone-numbers" className="hover:underline text-blue-600">Phone numbers</Link>
        <span>/</span>
        <span className="text-black">{number.number}</span>
        <span className="flex items-center gap-1 ml-2">
          <button
            className="p-1 rounded"
            disabled={!prev}
            aria-label="Previous number"
            onClick={() => prev && navigate(`/phone-system/phone-numbers/${prev.id}`)}
            style={{
              color: prev ? "#2563eb" : "#9ca3af",
              opacity: prev ? 1 : 0.5,
              cursor: prev ? "pointer" : "not-allowed",
              background: "transparent",
            }}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            className="p-1 rounded"
            disabled={!next}
            aria-label="Next number"
            onClick={() => next && navigate(`/phone-system/phone-numbers/${next.id}`)}
            style={{
              color: next ? "#2563eb" : "#9ca3af",
              opacity: next ? 1 : 0.5,
              cursor: next ? "pointer" : "not-allowed",
              background: "transparent",
            }}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </span>
      </div>
      {/* Title row */}
      <div className="flex items-center justify-between px-8 pt-2 pb-2">
        <div>
          <h1 className="text-3xl font-bold text-black">{number.number}</h1>
          <div className="text-base text-gray-500">{number.name}</div>
        </div>
        <div className="flex items-center gap-2">
          <a
            href="#"
            className="text-blue-700 underline text-base font-medium"
            target="_blank"
            rel="noopener noreferrer"
          >
            View usage
          </a>
          <Button className="bg-black text-white hover:bg-gray-900 px-4 py-2 text-base font-semibold">
            Reroute
          </Button>
          <Button variant="ghost" className="ml-2 px-2 py-2 text-black">
            <span className="text-2xl font-bold">⋮</span>
          </Button>
        </div>
      </div>
      {/* Tabs */}
      <div className="px-8">
        <Tabs defaultValue="overview" className="w-full">
          <div className="flex items-end">
            <TabsList
              className="flex items-end bg-transparent px-0 mb-0 border-0 rounded-none"
              style={{
                boxShadow: "none",
                borderRadius: 0,
                paddingLeft: 0,
                justifyContent: "flex-start",
                gap: 0,
                minHeight: 0,
              }}
            >
              <TabsTrigger
                value="overview"
                className="text-base font-medium px-0 py-3 mr-8 border-b-2 data-[state=active]:border-[#316be8] data-[state=active]:text-black data-[state=inactive]:border-transparent data-[state=inactive]:text-gray-500"
                style={{
                  background: "transparent",
                  boxShadow: "none",
                  borderRadius: 0,
                  minWidth: 0,
                  transition: "color 0.15s",
                  zIndex: 10,
                }}
              >
                Overview
              </TabsTrigger>
              <TabsTrigger
                value="settings"
                className="text-base font-medium px-0 py-3 mr-8 border-b-2 data-[state=active]:border-[#316be8] data-[state=active]:text-black data-[state=inactive]:border-transparent data-[state=inactive]:text-gray-500"
                style={{
                  background: "transparent",
                  boxShadow: "none",
                  borderRadius: 0,
                  minWidth: 0,
                  transition: "color 0.15s",
                  zIndex: 10,
                }}
              >
                Settings
              </TabsTrigger>
              <TabsTrigger
                value="activity"
                className="text-base font-medium px-0 py-3 border-b-2 data-[state=active]:border-[#316be8] data-[state=active]:text-black data-[state=inactive]:border-transparent data-[state=inactive]:text-gray-500"
                style={{
                  background: "transparent",
                  boxShadow: "none",
                  borderRadius: 0,
                  minWidth: 0,
                  transition: "color 0.15s",
                  zIndex: 10,
                }}
              >
                Activity
              </TabsTrigger>
            </TabsList>
          </div>
          {/* Divider line under the tab row */}
          <div
            style={{
              width: "100%",
              height: 1,
              background: "#e5e7eb",
              marginTop: 0,
              marginBottom: 0,
            }}
          />
          <TabsContent value="overview" className="">
            <div className="grid grid-cols-1 md:grid-cols-[340px_1fr] gap-6 items-start pt-6">
              {/* Details card */}
              <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col min-w-[260px] max-w-[340px]">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-semibold text-lg">Details</span>
                  <Button variant="outline" size="sm" className="text-blue-700 border-blue-200 hover:bg-blue-50 px-3 py-1.5 flex items-center gap-1">
                    <Edit2 className="w-4 h-4 mr-1" />
                    Edit details
                  </Button>
                </div>
                <div className="text-sm text-gray-900 mb-2">
                  <div className="mb-1"><span className="font-medium">Phone number</span><br />{number.number}</div>
                  <div className="mb-1"><span className="font-medium">Name</span><br />{number.name}</div>
                  <div className="mb-1"><span className="font-medium">Caller ID name</span><br />{number.callerId}</div>
                  <div className="mb-1"><span className="font-medium">Billing group</span><br />{number.billingGroup}</div>
                </div>
              </div>
              {/* Associated resources card */}
              <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col min-h-[160px]">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-semibold text-lg">Associated resources</span>
                  <span />
                </div>
                <table className="w-full text-sm">
                  <thead>
                    <tr>
                      <th className="text-left font-medium pb-2">Resource</th>
                      <th className="text-left font-medium pb-2">Reference</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="py-2">Account</td>
                      <td className="py-2">
                        <a href={number.accountUrl} className="text-blue-700 underline flex items-center gap-1" target="_blank" rel="noopener noreferrer">
                          {number.account}
                          <ExternalLink className="w-4 h-4 inline" />
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2">Dial plan</td>
                      <td className="py-2">
                        <a href={number.dialPlanUrl} className="text-blue-700 underline flex items-center gap-1" target="_blank" rel="noopener noreferrer">
                          {number.dialPlan}
                          <ExternalLink className="w-4 h-4 inline" />
                        </a>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="settings" className="pt-6">
            <div className="p-4 text-gray-500">Settings for this number will appear here.</div>
          </TabsContent>
          <TabsContent value="activity" className="pt-6">
            <div className="p-4 text-gray-500">Activity for this number will appear here.</div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}