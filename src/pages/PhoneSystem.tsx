import { PhoneSystemTertiaryMenu } from "@/components/PhoneSystemTertiaryMenu";

const PhoneSystem = () => (
  <div className="flex h-full min-h-0">
    <PhoneSystemTertiaryMenu />
    <div className="flex-1 min-w-0 h-full bg-white">
      <div className="p-8">
        <h1 className="text-3xl font-bold mb-4">Phone system</h1>
        <p className="text-lg text-gray-600">This is the Phone system page.</p>
      </div>
    </div>
  </div>
);

export default PhoneSystem;