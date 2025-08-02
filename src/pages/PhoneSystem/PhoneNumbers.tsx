import { useAccount } from "@/context/AccountContext";
import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { MoreVertical, ExternalLink } from "lucide-react";

const PAGE_SIZE_OPTIONS = [25, 50, 100];

function classifyPhoneNumbers(phoneNumbers) {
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

export default function PhoneNumbers() {
  const { data } = useAccount();

  // Use phone numbers and dial plans from context
  const phoneNumbers = data.phoneNumbers;
  const dialPlans = data.dialPlans;

  // Link phone numbers to dial plans by assignedPhoneNumbers
  const phoneNumberToDialPlan = useMemo(() => {
    const map = {};
    for (const plan of dialPlans) {
      if (Array.isArray(plan.assignedPhoneNumbers)) {
        for (const num of plan.assignedPhoneNumbers) {
          map[num] = plan;
        }
      }
    }
    return map;
  }, [dialPlans]);

  // Classify phone numbers
  const phoneNumberCounts = classifyPhoneNumbers(phoneNumbers);

  // Dynamic summary values
  const SUMMARY = [
    { label: "phone numbers", value: phoneNumbers.length, sub: [
      `${phoneNumberCounts.standard} standard`,
      `${phoneNumberCounts.international} international`,
      `${phoneNumberCounts.tollFree} toll-free`
    ] }
  ];

  return (
    <div className="flex flex-col h-full min-h-0 w-full max-w-6xl mx-auto px-0">
      <div className="flex items-center justify-between px-8 pt-8 pb-2">
        <div className="flex items-center gap-4">
          <h1 className="text-3xl font-bold text-black">Phone numbers</h1>
          <a
            href="#"
            className="text-blue-700 underline text-base font-medium flex items-center gap-1"
            target="_blank"
            rel="noopener noreferrer"
          >
            <ExternalLink className="w-4 h-4" />
            View usage
          </a>
        </div>
        <div className="flex gap-2 items-center">
          <Button
            variant="outline"
            className="border-gray-200 text-[#316be8] bg-white hover:bg-blue-50 px-3 py-2 text-base font-medium"
            type="button"
          >
            Port existing numbers
          </Button>
          <Button
            className="bg-black text-white hover:bg-gray-900 px-3 py-2 text-base font-semibold"
            type="button"
          >
            + Order new numbers
          </Button>
          <button
            type="button"
            className="ml-1 p-2 rounded-full hover:bg-blue-50 transition"
            aria-label="More actions"
            style={{ lineHeight: 0 }}
          >
            <MoreVertical className="w-6 h-6 text-[#316be8]" />
          </button>
        </div>
      </div>
      <div className="flex-1 min-h-0 flex flex-col px-8 pb-0">
        {/* Table */}
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden mb-10">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left font-bold py-4 px-6 bg-white text-black text-base">Number</th>
                <th className="text-left font-bold py-4 px-6 bg-white text-black text-base">Name</th>
                <th className="text-left font-bold py-4 px-6 bg-white text-black text-base">Caller ID name</th>
                <th className="text-left font-bold py-4 px-6 bg-white text-black text-base">Type</th>
                <th className="text-left font-bold py-4 px-6 bg-white text-black text-base">Route to</th>
              </tr>
            </thead>
            <tbody>
              {phoneNumbers.map((row) => (
                <tr key={row.id} className="border-b border-gray-100">
                  <td className="py-4 px-6">{row.number}</td>
                  <td className="py-4 px-6">{row.name}</td>
                  <td className="py-4 px-6">{row.callerId}</td>
                  <td className="py-4 px-6">{row.type}</td>
                  <td className="py-4 px-6">
                    {phoneNumberToDialPlan[row.number] ? (
                      <span>
                        <span className="font-semibold">{phoneNumberToDialPlan[row.number].name}</span>
                        {" "}
                        <span className="text-xs text-gray-500">#{phoneNumberToDialPlan[row.number].extension}</span>
                      </span>
                    ) : (
                      <span className="text-[#316be8] font-medium cursor-pointer hover:underline">Unconfigured</span>
                    )}
                  </td>
                </tr>
              ))}
              {phoneNumbers.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center py-8 text-gray-400">
                    No phone numbers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}