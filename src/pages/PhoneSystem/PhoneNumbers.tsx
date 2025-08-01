import { PhoneNumbersTable } from "@/components/PhoneNumbersTable";

const PhoneNumbers = () => (
  <div className="p-8 max-w-6xl mx-auto">
    <div className="flex items-center justify-between mb-6">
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
    </div>
    <PhoneNumbersTable />
  </div>
);

export default PhoneNumbers;