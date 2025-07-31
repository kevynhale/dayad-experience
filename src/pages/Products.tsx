import { useState } from "react";
import { InfoBanner } from "@/components/InfoBanner";

const PRODUCTS = [
  {
    name: "GoTo Connect CX for Automotive",
    description: "Automotive platform with calls, messaging, and more",
    features: [
      {
        icon: "phone",
        label: "Phone",
        usage: "366 in use",
        subtext: "Cloud calls on any device",
      },
    ],
  },
];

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
        {/* GoTo Connect Summary */}
        <h2 className="text-xl font-semibold mb-4 mt-2 text-black dark:text-white">GoTo Connect Summary</h2>
        <div className="flex gap-10 mb-8">
          <div>
            <div className="text-4xl font-bold leading-tight text-black dark:text-white">333</div>
            <div className="text-base text-gray-600 dark:text-gray-300 font-medium">users</div>
          </div>
          <div>
            <div className="text-4xl font-bold leading-tight text-black dark:text-white">45</div>
            <div className="text-base text-gray-600 dark:text-gray-300 font-medium">numbers</div>
          </div>
        </div>
        {/* Product Table */}
        <div className="rounded-lg border overflow-hidden bg-white dark:bg-[#23272c] w-full" style={{ minWidth: 400, maxWidth: 900 }}>
          <div className="grid grid-cols-1">
            {/* Table header */}
            <div className="bg-gray-50 dark:bg-[#23272c] px-6 py-3 text-xs font-semibold text-gray-700 dark:text-gray-200 border-b">
              Name
            </div>
            {/* Product rows */}
            {PRODUCTS.map((product) => (
              <div key={product.name} className="px-6 py-4 border-b last:border-b-0">
                <div className="font-medium text-lg text-black dark:text-white">{product.name}</div>
                <div className="text-gray-500 dark:text-gray-300 text-sm mb-3">{product.description}</div>
                {/* Features */}
                {product.features.map((f) => (
                  <div key={f.label} className="flex items-center gap-2 mb-1">
                    {/* Phone icon badge */}
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded bg-[#19a463]">
                      {/* Phone icon SVG */}
                      <svg
                        width="20"
                        height="20"
                        fill="none"
                        viewBox="0 0 24 24"
                        className="text-white"
                      >
                        <path
                          d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3.09 5.18 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.72c.13.81.36 1.6.68 2.34a2 2 0 0 1-.45 2.11l-.91.91a16 16 0 0 0 6.29 6.29l.91-.91a2 2 0 0 1 2.11-.45c.74.32 1.53.55 2.34.68A2 2 0 0 1 22 16.92z"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="font-medium text-base text-black dark:text-white">
                      {f.label}
                      <span className="text-gray-500 dark:text-gray-300 font-normal text-sm ml-1">
                        ({f.usage})
                      </span>
                    </span>
                  </div>
                ))}
                <div className="text-gray-500 dark:text-gray-300 text-xs ml-9">{product.features[0].subtext}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}