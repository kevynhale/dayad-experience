import { PhoneNumbersTable } from "@/components/PhoneNumbersTable";
import { Button } from "@/components/ui/button";

const PhoneNumbers = () => (
  <div className="flex flex-col h-full min-h-0 w-full max-w-6xl mx-auto px-0">
    <div className="flex items-center justify-between px-8 pt-8 pb-2">
      <div className="flex items-center gap-4">
        <h1 className="text-3xl font-bold text-black">Phone numbers</h1>
        <a
          href="#"
          className="text-blue-700 underline text-base font-medium"
          target="_blank"
          rel="noopener noreferrer"
        >
          View usage
        </a>
      </div>
      <div className="flex gap-2">
        <Button
          variant="outline"
          className="border-gray-200 text-black bg-white hover:bg-gray-100 px-3 py-2 text-base"
          type="button"
        >
          Port existing numbers
        </Button>
        <Button
          className="bg-black text-white hover:bg-gray-900 px-3 py-2 text-base"
          type="button"
        >
          + Order new numbers
        </Button>
      </div>
    </div>
    <div className="flex-1 min-h-0 flex flex-col px-8 pb-0">
      <PhoneNumbersTable />
    </div>
  </div>
);

export default PhoneNumbers;