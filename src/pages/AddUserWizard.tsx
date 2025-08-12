import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { X, ChevronLeft } from "lucide-react";
import { useAccount } from "@/context/AccountContext";

// Dummy product data for step 1
const PRODUCTS = [
  {
    id: "goto-connect-standard",
    name: "GoTo Connect Standard",
    description: "Unified phone and meeting software.",
    licenses: 211,
    capabilities: [
      { icon: "phone", label: "Phone" },
      { icon: "video", label: "Meetings" },
      { icon: "console", label: "Attendant console" },
    ],
    children: [
      {
        id: "phone",
        name: "Phone",
        description: "Cloud calls on any device.",
        licenses: 211,
      },
      {
        id: "meetings",
        name: "Meetings",
        description: "Online meetings on any device.",
        licenses: 101,
      },
      {
        id: "console",
        name: "Attendant console",
        description: "Call management in one simple view",
        licenses: 25,
        total: 250,
      },
    ],
  },
];

// Helper for capability icons
function CapabilityIcon({ icon }: { icon: string }) {
  if (icon === "phone")
    return (
      <span className="inline-flex items-center justify-center rounded bg-[#19a463] w-7 h-7 mr-1">
        <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.72 19.72 0 0 1 2.1 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13 1.05.37 2.07.73 3.06a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.02-1.02a2 2 0 0 1 2.11-.45c.99.36 2.01.6 3.06.73A2 2 0 0 1 22 16.92z" stroke="#fff" strokeWidth="2" />
        </svg>
      </span>
    );
  if (icon === "video")
    return (
      <span className="inline-flex items-center justify-center rounded bg-[#f7931d] w-7 h-7 mr-1">
        <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
          <rect x="2" y="7" width="15" height="10" rx="2" stroke="#fff" strokeWidth="2" />
          <path d="M17 9l4-2v10l-4-2" stroke="#fff" strokeWidth="2" />
        </svg>
      </span>
    );
  if (icon === "console")
    return (
      <span className="inline-flex items-center justify-center rounded bg-[#38649a] w-7 h-7 mr-1">
        <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
          <rect x="3" y="3" width="18" height="18" rx="2" stroke="#fff" strokeWidth="2" />
          <path d="M7 7h10v10H7z" stroke="#fff" strokeWidth="2" />
        </svg>
      </span>
    );
  return null;
}

export default function AddUserWizard() {
  const navigate = useNavigate();
  const { data } = useAccount();
  const allUsers = data.users;

  // Wizard state
  const [step, setStep] = useState(1);

  // Step 1: Product selection
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);

  // Step 2: User details
  const [user, setUser] = useState({
    firstName: "",
    lastName: "",
    email: "",
    extension: "",
  });
  const [userTouched, setUserTouched] = useState({
    firstName: false,
    lastName: false,
    email: false,
  });

  // Step 3: Preferences
  const [prefs, setPrefs] = useState({
    template: "Default",
    role: "Member",
    groups: "",
    language: "English (US) - English (US)",
    timezone: "(GMT-06:00) Mountain Time (US and Canada)",
    sendWelcome: true,
    welcomeEmail: "Default welcome email",
  });

  // Validation
  const emailExists = user.email && allUsers.some(u => u.email.toLowerCase() === user.email.toLowerCase());
  const canContinueStep1 = !!selectedProduct;
  const canContinueStep2 =
    user.firstName.trim() &&
    user.lastName.trim() &&
    user.email.trim() &&
    !emailExists;

  // Stepper bar
  function Stepper() {
    return (
      <div className="w-full flex items-center mt-2 mb-8">
        <div className="flex-1 h-2 bg-black" style={{ marginRight: 8, opacity: step >= 1 ? 1 : 0.1 }} />
        <div className="flex-1 h-2 bg-black" style={{ marginRight: 8, opacity: step >= 2 ? 1 : 0.1 }} />
        <div className="flex-1 h-2 bg-black" style={{ opacity: step >= 3 ? 1 : 0.1 }} />
      </div>
    );
  }

  // Step 1: Select products
  function Step1() {
    return (
      <div className="max-w-5xl mx-auto w-full">
        <h2 className="text-3xl font-bold mb-2">1. Select products</h2>
        <div className="text-lg text-gray-700 mb-8">
          Select products for the people you want to invite. For different products and settings, invite users separately.
        </div>
        <table className="w-full border-separate" style={{ borderSpacing: 0 }}>
          <thead>
            <tr className="text-gray-700 text-base border-b">
              <th className="text-left font-medium pb-2">Full name</th>
              <th className="text-left font-medium pb-2">Licenses</th>
              <th className="text-left font-medium pb-2">Capabilities</th>
            </tr>
          </thead>
          <tbody>
            {PRODUCTS.map(prod => (
              <tr key={prod.id} className="border-b last:border-b-0">
                <td className="py-4 align-top">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedProduct === prod.id}
                      onChange={() => setSelectedProduct(selectedProduct === prod.id ? null : prod.id)}
                      className="w-5 h-5 accent-blue-600 mt-1"
                    />
                    <div>
                      <div className="font-medium text-lg">{prod.name}</div>
                      <div className="text-gray-500 text-base">{prod.description}</div>
                      {/* Children */}
                      <div className="mt-2 ml-1">
                        {prod.children.map(child => (
                          <div key={child.id} className="flex items-center gap-2 mb-1">
                            <input type="checkbox" disabled className="w-4 h-4 accent-blue-600" />
                            <span className="font-medium text-base">{child.name}</span>
                            <span className="text-gray-500 text-base">{child.description}</span>
                            <span className="text-gray-400 text-base ml-2">
                              Licenses in use: {child.licenses}
                              {child.total ? ` / ${child.total}` : ""}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </label>
                </td>
                <td className="py-4 align-top">
                  <div className="flex items-center gap-2">
                    <div className="w-32 h-3 bg-blue-200 rounded-full">
                      <div className="h-3 bg-blue-600 rounded-full" style={{ width: "70%" }} />
                    </div>
                    <span className="text-base text-gray-700">{prod.licenses} in use</span>
                  </div>
                </td>
                <td className="py-4 align-top">
                  <div className="flex items-center gap-2">
                    {prod.capabilities.map(c => (
                      <CapabilityIcon key={c.icon} icon={c.icon} />
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  // Step 2: User details
  function Step2() {
    return (
      <div className="max-w-5xl mx-auto w-full">
        <h2 className="text-3xl font-bold mb-2">2. Add users</h2>
        <div className="text-lg text-gray-700 mb-8">
          Add your users. These users will share the same products and settings.
        </div>
        <div className="flex gap-4 items-end">
          <div className="flex flex-col flex-1 min-w-[220px]">
            <label className="text-base font-medium mb-1">Name</label>
            <input
              className={`border rounded px-4 py-3 text-base ${userTouched.firstName && !user.firstName.trim() ? "border-red-400" : "border-gray-300"}`}
              placeholder="Enter full name"
              value={user.firstName}
              onChange={e => setUser({ ...user, firstName: e.target.value })}
              onBlur={() => setUserTouched(t => ({ ...t, firstName: true }))}
              autoFocus
            />
            {userTouched.firstName && !user.firstName.trim() && (
              <span className="text-xs text-red-500 mt-1">Required</span>
            )}
          </div>
          <div className="flex flex-col flex-1 min-w-[220px]">
            <label className="text-base font-medium mb-1">Email</label>
            <input
              className={`border rounded px-4 py-3 text-base ${userTouched.email && (!user.email.trim() || emailExists) ? "border-red-400" : "border-gray-300"}`}
              placeholder="Enter email address"
              value={user.email}
              onChange={e => setUser({ ...user, email: e.target.value })}
              onBlur={() => setUserTouched(t => ({ ...t, email: true }))}
              type="email"
            />
            {userTouched.email && !user.email.trim() && (
              <span className="text-xs text-red-500 mt-1">Required</span>
            )}
            {userTouched.email && user.email.trim() && emailExists && (
              <span className="text-xs text-red-500 mt-1">Email already exists</span>
            )}
          </div>
          <div className="flex flex-col min-w-[120px]">
            <label className="text-base font-medium mb-1">Extension</label>
            <input
              className="border border-gray-300 rounded px-4 py-3 text-base"
              placeholder="0444"
              value={user.extension}
              onChange={e => setUser({ ...user, extension: e.target.value })}
            />
          </div>
          <div className="flex flex-col min-w-[180px]">
            <label className="text-base font-medium mb-1">Emergency location</label>
            <select className="border border-gray-300 rounded px-4 py-3 text-base">
              <option>Use default</option>
            </select>
          </div>
          <div className="flex flex-col min-w-[180px]">
            <label className="text-base font-medium mb-1">
              Phone numbers <span className="text-gray-400">(optional)</span>
            </label>
            <input
              className="border border-gray-300 rounded px-4 py-3 text-base"
              placeholder="Search..."
              disabled
            />
          </div>
        </div>
        <div className="flex gap-6 mt-6">
          <button className="text-base font-medium text-black flex items-center gap-1" type="button" disabled>
            <span className="text-xl">+</span> Add another user
          </button>
          <button className="text-base font-medium text-black flex items-center gap-1" type="button" disabled>
            <span className="text-xl">⤴</span> Import from CSV
          </button>
        </div>
      </div>
    );
  }

  // Step 3: Configure users
  function Step3() {
    return (
      <div className="max-w-5xl mx-auto w-full">
        <h2 className="text-3xl font-bold mb-2">3. Configure users</h2>
        <div className="text-lg text-gray-700 mb-8">Select user preferences</div>
        <div className="grid grid-cols-2 gap-8 max-w-2xl">
          <div>
            <label className="block text-base font-medium mb-1">Product settings template</label>
            <select
              className="border border-gray-300 rounded px-4 py-3 text-base w-full"
              value={prefs.template}
              onChange={e => setPrefs({ ...prefs, template: e.target.value })}
            >
              <option>Default</option>
            </select>
          </div>
          <div>
            <label className="block text-base font-medium mb-1">Admin role</label>
            <select
              className="border border-gray-300 rounded px-4 py-3 text-base w-full"
              value={prefs.role}
              onChange={e => setPrefs({ ...prefs, role: e.target.value })}
            >
              <option>Member</option>
              <option>Admin</option>
              <option>Super admin</option>
            </select>
          </div>
          <div>
            <label className="block text-base font-medium mb-1">Member of following user groups</label>
            <select
              className="border border-gray-300 rounded px-4 py-3 text-base w-full"
              value={prefs.groups}
              onChange={e => setPrefs({ ...prefs, groups: e.target.value })}
            >
              <option value="">Select user groups</option>
            </select>
          </div>
          <div>
            <label className="block text-base font-medium mb-1">Language</label>
            <select
              className="border border-gray-300 rounded px-4 py-3 text-base w-full"
              value={prefs.language}
              onChange={e => setPrefs({ ...prefs, language: e.target.value })}
            >
              <option>English (US) - English (US)</option>
            </select>
          </div>
          <div>
            <label className="block text-base font-medium mb-1">Time zone</label>
            <select
              className="border border-gray-300 rounded px-4 py-3 text-base w-full"
              value={prefs.timezone}
              onChange={e => setPrefs({ ...prefs, timezone: e.target.value })}
            >
              <option>(GMT-06:00) Mountain Time (US and Canada)</option>
            </select>
          </div>
          <div className="flex items-center mt-7">
            <input
              type="checkbox"
              checked={prefs.sendWelcome}
              onChange={e => setPrefs({ ...prefs, sendWelcome: e.target.checked })}
              className="w-5 h-5 accent-blue-600 mr-2"
              id="send-welcome"
            />
            <label htmlFor="send-welcome" className="text-base font-medium">Send welcome email</label>
          </div>
          <div>
            <label className="block text-base font-medium mb-1">Welcome email</label>
            <select
              className="border border-gray-300 rounded px-4 py-3 text-base w-full"
              value={prefs.welcomeEmail}
              onChange={e => setPrefs({ ...prefs, welcomeEmail: e.target.value })}
            >
              <option>Default welcome email</option>
            </select>
            <button className="text-base text-black underline mt-2" type="button" disabled>
              Show preview
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Main render
  return (
    <div className="fixed inset-0 bg-white z-[200] flex flex-col h-full w-full">
      {/* Header */}
      <div className="flex items-center justify-between px-8 pt-8 pb-2 border-b border-gray-200">
        <h1 className="text-2xl font-semibold">Add users</h1>
        <button
          className="text-2xl p-2 rounded hover:bg-gray-100"
          aria-label="Close"
          onClick={() => navigate(-1)}
        >
          <X className="w-6 h-6" />
        </button>
      </div>
      {/* Stepper */}
      <div className="px-8">
        <Stepper />
      </div>
      {/* Step content */}
      <div className="flex-1 px-8 py-2 overflow-y-auto">
        {step === 1 && <Step1 />}
        {step === 2 && <Step2 />}
        {step === 3 && <Step3 />}
      </div>
      {/* Footer */}
      <div className="w-full border-t border-gray-200 bg-white px-8 py-4 flex items-center justify-between">
        <div>
          {step > 1 && (
            <button
              className="text-base flex items-center gap-1 text-black"
              onClick={() => setStep(step - 1)}
            >
              <ChevronLeft className="w-5 h-5" />
              Back
            </button>
          )}
        </div>
        <div>
          {step < 3 && (
            <button
              className={`bg-black text-white rounded px-6 py-2 text-base font-semibold ${((step === 1 && !canContinueStep1) || (step === 2 && !canContinueStep2)) ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-900"}`}
              disabled={(step === 1 && !canContinueStep1) || (step === 2 && !canContinueStep2)}
              onClick={() => setStep(step + 1)}
            >
              Next
            </button>
          )}
          {step === 3 && (
            <button
              className="bg-black text-white rounded px-6 py-2 text-base font-semibold hover:bg-gray-900"
              onClick={() => {
                // Here you would add the user to the system
                navigate(-1);
              }}
            >
              Add user
            </button>
          )}
        </div>
      </div>
    </div>
  );
}