import { Info } from "lucide-react";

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
  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      {/* Heading */}
      <h1 className="text-4xl font-bold mb-6">Your products</h1>

      {/* Info box */}
      <div className="flex items-center gap-3 border rounded-lg px-4 py-2 bg-white mb-8 shadow-sm">
        <Info className="w-5 h-5 text-gray-700" />
        <span>
          <a
            href="#"
            className="text-blue-700 font-medium underline hover:text-blue-900"
          >
            Resolve
          </a>{" "}
          is managed from another account.
        </span>
      </div>

      {/* GoTo Connect Summary */}
      <h2 className="text-xl font-semibold mb-4">GoTo Connect Summary</h2>
      <div className="flex gap-10 mb-8">
        <div>
          <div className="text-4xl font-bold leading-tight">333</div>
          <div className="text-base text-gray-600 font-medium">users</div>
        </div>
        <div>
          <div className="text-4xl font-bold leading-tight">45</div>
          <div className="text-base text-gray-600 font-medium">numbers</div>
        </div>
      </div>

      {/* Product Table */}
      <div className="rounded-lg border overflow-hidden bg-white">
        <div className="grid grid-cols-1">
          {/* Table header */}
          <div className="bg-gray-50 px-6 py-3 text-xs font-semibold text-gray-700 border-b">
            Name
          </div>
          {/* Product rows */}
          {PRODUCTS.map((product) => (
            <div key={product.name} className="px-6 py-4 border-b last:border-b-0">
              <div className="font-medium text-lg">{product.name}</div>
              <div className="text-gray-500 text-sm mb-3">{product.description}</div>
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
                  <span className="font-medium text-base">
                    {f.label}
                    <span className="text-gray-500 font-normal text-sm ml-1">
                      ({f.usage})
                    </span>
                  </span>
                </div>
              ))}
              <div className="text-gray-500 text-xs ml-9">{product.features[0].subtext}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}