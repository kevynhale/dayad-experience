import { Button } from "@/components/ui/button";
import { MoreVertical, ExternalLink } from "lucide-react";
import { useAccount } from "@/context/AccountContext";
import { generateAccountPhoneNumbers } from "@/data/accountPhoneNumbers";
import { useMemo } from "react";
import { PhoneNumbersTable } from "@/components/PhoneNumbersTable";

const PhoneNumbers = () => {
  const { data } = useAccount();
  // Generate phone numbers based on current account context
  const phoneNumbers = useMemo(() => generateAccountPhoneNumbers(data), [data]);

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
        {/* Pass the generated phone numbers to the table */}
        <PhoneNumbersTable phoneNumbers={phoneNumbers} />
      </div>
    </div>
  );
};

export default PhoneNumbers;