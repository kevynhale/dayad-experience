import React from "react";
import { X, ChevronUp, ChevronDown, Info, Plus, Upload, ChevronLeft } from "lucide-react";
import { ALL_EXTENSIONS_MODEL } from "@/data/extensionsModel";

const PRODUCTS = [
  {
    name: "GoTo Connect Standard",
    description: "Unified phone and meeting software.",
    licensesUsed: 211,
    licensesTotal: 250,
    capabilities: [
      { icon: "phone", color: "#4CAF50", label: "Phone" },
      { icon: "video", color: "#FF9800", label: "Meetings" },
      { icon: "console", color: "#3F51B5", label: "Attendant console" },
    ],
    features: [
      {
        name: "Phone",
        description: "Cloud calls on any device.",
        licensesUsed: 211,
        icon: "phone",
        color: "#4CAF50",
      },
      {
        name: "Meetings",
        description: "Online meetings on any device.",
        licensesUsed: 101,
        icon: "video",
        color: "#FF9800",
      },
      {
        name: "Attendant console",
        description: "Call management in one simple view",
        licensesUsed: 25,
        licensesTotal: 250,
        icon: "console",
        color: "#3F51B5",
      },
    ],
  },
];

function CapabilityIcon({ icon, color }: { icon: string; color: string }) {
  if (icon === "phone") {
    return (
      <span className="inline-flex items-center justify-center rounded bg-[#4CAF50] w-7 h-7 mr-1">
        <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.72 19.72 0 0 1 3.08 4.18 2 2 0 0 1 5 2h3a2 2 0 0 1 2 1.72c.13 1.05.37 2.07.72 3.06a2 2 0 0 1-.45 2.11l-1.27 1.27a16 16 0 0 0 6.29 6.29l1.27-1.27a2 2 0 0 1 2.11-.45c.99.35 2.01.59 3.06.72A2 2 0 0 1 22 16.92z" stroke="#fff" strokeWidth="2" />
        </svg>
      </span>
    );
  }
  if (icon === "video") {
    return (
      <span className="inline-flex items-center justify-center rounded bg-[#FF9800] w-7 h-7 mr-1">
        <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
          <rect x="2" y="7" width="15" height="10" rx="2" stroke="#fff" strokeWidth="2"/>
          <path d="M17 9l4-2v10l-4-2" stroke="#fff" strokeWidth="2"/>
        </svg>
      </span>
    );
  }
  if (icon === "console") {
    return (
      <span className="inline-flex items-center justify-center rounded bg-[#3F51B5] w-7 h-7 mr-1">
        <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
          <rect x="3" y="3" width="18" height="18" rx="2" stroke="#fff" strokeWidth="2"/>
          <path d="M7 9l5 5-5 5" stroke="#fff" strokeWidth="2"/>
        </svg>
      </span>
    );
  }
  return null;
}

const EMERGENCY_LOCATIONS = ["Use default", "HQ", "Remote Office"];
const PHONE_NUMBERS = [
  { value: "555-123-4567", label: "555-123-4567" },
  { value: "555-987-6543", label: "555-987-6543" },
];

const PRODUCT_TEMPLATES = ["Default"];
const ADMIN_ROLES = ["Member", "Admin", "Super admin"];
const USER_GROUPS = [
  { value: "Administrators", label: "Administrators" },
  { value: "Support", label: "Support" },
  { value: "Sales", label: "Sales" },
  { value: "QA", label: "QA" },
  { value: "Managers", label: "Managers" },
  { value: "Developers", label: "Developers" },
];
const LANGUAGES = [
  { value: "en-US", label: "English (US) - English (US)" },
  { value: "es-ES", label: "Spanish (ES) - Español (ES)" },
];
const TIMEZONES = [
  { value: "MT", label: "(GMT-06:00) Mountain Time (US and Canada)" },
  { value: "ET", label: "(GMT-05:00) Eastern Time (US and Canada)" },
  { value: "PT", label: "(GMT-08:00) Pacific Time (US and Canada)" },
];
const WELCOME_EMAILS = [
  { value: "default", label: "Default welcome email" },
  { value: "custom", label: "Custom welcome email" },
];

function validateName(name: string) {
  if (!name) return false;
  const parts = name.trim().split(/\s+/);
  return parts.length >= 2 && parts[0].length > 1 && parts[1].length > 1;
}
function validateEmail(email: string) {
  if (!email) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Get all extension numbers as strings, sorted numerically
const ALL_EXTENSIONS = React.useMemo
  ? undefined // will be set in component
  : ALL_EXTENSIONS_MODEL.map(e => e.extension).sort((a, b) => Number(a) - Number(b));

export function AddUserModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  // Get all extension numbers as strings, sorted numerically
  const ALL_EXTENSIONS = React.useMemo(
    () =>
      ALL_EXTENSIONS_MODEL
        .map(e => e.extension)
        .filter(ext => /^\d+$/.test(ext))
        .sort((a, b) => Number(a) - Number(b)),
    []
  );

  const [step, setStep] = React.useState(1);
  const [expanded, setExpanded] = React.useState(true);

  // Step 2 state
  const [users, setUsers] = React.useState([
    {
      name: "",
      email: "",
      extension: ALL_EXTENSIONS[0] || "",
      emergency: EMERGENCY_LOCATIONS[0],
      phone: "",
    },
  ]);
  const [phoneSearch, setPhoneSearch] = React.useState("");

  // Step 2 validation state
  const [showValidation, setShowValidation] = React.useState(false);

  // Step 3 state
  const [productTemplate, setProductTemplate] = React.useState(PRODUCT_TEMPLATES[0]);
  const [adminRole, setAdminRole] = React.useState(ADMIN_ROLES[0]);
  const [userGroup, setUserGroup] = React.useState("");
  const [language, setLanguage] = React.useState(LANGUAGES[0].value);
  const [timezone, setTimezone] = React.useState(TIMEZONES[0].value);
  const [sendWelcome, setSendWelcome] = React.useState(true);
  const [welcomeEmail, setWelcomeEmail] = React.useState(WELCOME_EMAILS[0].value);

  // Helper: get next available extension (not used in users)
  function getNextAvailableExtension(currentUsers: typeof users) {
    const used = new Set(currentUsers.map(u => u.extension));
    for (const ext of ALL_EXTENSIONS) {
      if (!used.has(ext)) return ext;
    }
    // fallback: empty string if all used
    return "";
  }

  function handleUserChange(idx: number, field: string, value: string) {
    setUsers((prev) =>
      prev.map((u, i) => (i === idx ? { ...u, [field]: value } : u))
    );
  }
  function handleAddUser() {
    setUsers((prev) => [
      ...prev,
      {
        name: "",
        email: "",
        extension: getNextAvailableExtension(prev),
        emergency: EMERGENCY_LOCATIONS[0],
        phone: "",
      },
    ]);
  }

  function handleRemoveUser(idx: number) {
    setUsers((prev) => prev.filter((_, i) => i !== idx));
  }

  // Validation logic for step 2
  const userErrors = users.map(u => ({
    name: !validateName(u.name),
    email: !validateEmail(u.email),
  }));
  const hasStep2Errors = userErrors.some(e => e.name || e.email);

  function handleNextStep2() {
    setShowValidation(true);
    if (!hasStep2Errors) {
      setStep(3);
      setShowValidation(false);
    }
  }

  if (!open) return null;

  // Progress bar logic
  const progress = step === 1 ? "33.33%" : step === 2 ? "66.66%" : "100%";

  // Step 1: Product selection (unchanged)
  function renderStep1() {
    // ... unchanged ...
    // (omitted for brevity, see previous code)
    return (
      <div className="flex-1 overflow-auto px-8 py-8">
        <h1 className="text-3xl font-bold mb-2">1. Select products <span className="font-normal text-gray-500">(optional)</span></h1>
        <div className="text-lg text-gray-700 mb-8">
          Select products for the people you want to invite. For different products and settings, invite users separately.
        </div>
        {/* Table */}
        <div className="border-t border-gray-200">
          <div className="flex items-center text-gray-500 text-base font-medium py-4 px-2" style={{ borderBottom: "1px solid #e5e7eb" }}>
            <div className="w-1/2 pl-2">Full name</div>
            <div className="w-1/4 text-left">Licenses</div>
            <div className="w-1/4 text-left">Capabilities</div>
          </div>
          {/* Product row */}
          <div className="flex flex-col">
            <div className="flex items-center py-4 px-2 border-b border-gray-200 group">
              <input type="checkbox" className="w-5 h-5 mr-4" />
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-lg text-black">GoTo Connect Standard</div>
                <div className="text-gray-500 text-base">Unified phone and meeting software.</div>
              </div>
              <div className="w-1/4 flex items-center">
                <div className="flex-1 mr-3">
                  <div className="w-full h-3 bg-gray-200 rounded-full">
                    <div className="h-3 bg-blue-600 rounded-full" style={{ width: "80%" }} />
                  </div>
                </div>
                <span className="text-base text-gray-700 font-medium">211 in use</span>
              </div>
              <div className="w-1/4 flex items-center gap-2">
                <CapabilityIcon icon="phone" color="#4CAF50" />
                <CapabilityIcon icon="video" color="#FF9800" />
                <CapabilityIcon icon="console" color="#3F51B5" />
                <button
                  className="ml-2 p-1 rounded hover:bg-gray-100"
                  aria-label={expanded ? "Collapse" : "Expand"}
                  onClick={() => setExpanded((v) => !v)}
                  type="button"
                >
                  {expanded ? (
                    <ChevronUp className="w-5 h-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500" />
                  )}
                </button>
              </div>
            </div>
            {/* Features (expandable) */}
            {expanded && (
              <div className="pl-12 pr-2 pb-2">
                {/* Phone */}
                <div className="flex items-center py-2">
                  <input type="checkbox" className="w-5 h-5 mr-4" />
                  <CapabilityIcon icon="phone" color="#4CAF50" />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-base text-black">Phone</div>
                    <div className="text-gray-500 text-base">Cloud calls on any device.</div>
                    <div className="text-gray-400 text-sm">Licenses in use: 211</div>
                  </div>
                </div>
                {/* Meetings */}
                <div className="flex items-center py-2">
                  <input type="checkbox" className="w-5 h-5 mr-4" />
                  <CapabilityIcon icon="video" color="#FF9800" />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-base text-black">Meetings</div>
                    <div className="text-gray-500 text-base">Online meetings on any device.</div>
                    <div className="text-gray-400 text-sm">Licenses in use: 101</div>
                  </div>
                </div>
                {/* Attendant console */}
                <div className="flex items-center py-2">
                  <input type="checkbox" className="w-5 h-5 mr-4" />
                  <CapabilityIcon icon="console" color="#3F51B5" />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-base text-black">Attendant console</div>
                    <div className="text-gray-500 text-base">Call management in one simple view</div>
                    <div className="text-gray-400 text-sm">Licenses: 25/250</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Step 2: Add users
  function renderStep2() {
    return (
      <div className="flex-1 overflow-auto px-8 py-8">
        <h1 className="text-3xl font-bold mb-2">2. Add users</h1>
        <div className="text-lg text-gray-700 mb-8">
          Add your users. These users will share the same products and settings.
        </div>
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[1100px]">
            <thead>
              <tr className="text-gray-900 text-base font-medium">
                <th className="text-left pb-2 pr-4">Name</th>
                <th className="text-left pb-2 pr-4">Email</th>
                <th className="text-left pb-2 pr-4">
                  <span className="inline-flex items-center gap-1">
                    Extension
                    <Info className="w-4 h-4 text-gray-400" />
                  </span>
                </th>
                <th className="text-left pb-2 pr-4">
                  Emergency location
                </th>
                <th className="text-left pb-2 pr-4">
                  <span className="inline-flex items-center gap-1">
                    Phone numbers <span className="text-xs text-gray-500">(optional)</span>
                    <Info className="w-4 h-4 text-gray-400" />
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {users.map((u, idx) => {
                const error = userErrors[idx];
                // Get available extensions for this row (not used by other users)
                const usedExts = new Set(users.map((user, i) => i === idx ? null : user.extension));
                const availableExts = ALL_EXTENSIONS.filter(ext => !usedExts.has(ext) || u.extension === ext);
                return (
                  <tr key={idx}>
                    <td className="pr-4 py-2 align-top">
                      <input
                        className={`w-full border rounded px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-200 ${
                          showValidation && error.name
                            ? "border-[#e53935] bg-[#fff5f5]"
                            : "border-gray-300"
                        }`}
                        placeholder="Enter full name"
                        value={u.name}
                        onChange={e => handleUserChange(idx, "name", e.target.value)}
                        autoComplete="off"
                      />
                      {showValidation && error.name && (
                        <div className="text-xs text-[#e53935] mt-1 font-medium">Required</div>
                      )}
                    </td>
                    <td className="pr-4 py-2 align-top">
                      <input
                        className={`w-full border rounded px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-200 ${
                          showValidation && error.email
                            ? "border-[#e53935] bg-[#fff5f5]"
                            : "border-gray-300"
                        }`}
                        placeholder="Enter email address"
                        value={u.email}
                        onChange={e => handleUserChange(idx, "email", e.target.value)}
                        autoComplete="off"
                      />
                      {showValidation && error.email && (
                        <div className="text-xs text-[#e53935] mt-1 font-medium">Required</div>
                      )}
                    </td>
                    <td className="pr-4 py-2">
                      <select
                        className="w-full border border-gray-300 rounded px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-200"
                        value={u.extension}
                        onChange={e => handleUserChange(idx, "extension", e.target.value)}
                      >
                        {availableExts.map(ext => (
                          <option key={ext} value={ext}>{ext}</option>
                        ))}
                      </select>
                    </td>
                    <td className="pr-4 py-2">
                      <select
                        className="w-full border border-gray-300 rounded px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-200"
                        value={u.emergency}
                        onChange={e => handleUserChange(idx, "emergency", e.target.value)}
                      >
                        {EMERGENCY_LOCATIONS.map(loc => (
                          <option key={loc} value={loc}>{loc}</option>
                        ))}
                      </select>
                    </td>
                    <td className="pr-4 py-2">
                      <div className="flex items-center gap-2">
                        <input
                          className="w-full border border-gray-300 rounded px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-200"
                          placeholder="Search..."
                          value={u.phone}
                          onChange={e => handleUserChange(idx, "phone", e.target.value)}
                          list={`phone-options-${idx}`}
                        />
                        <select
                          className="border border-gray-300 rounded px-2 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-200"
                          value={u.phone}
                          onChange={e => handleUserChange(idx, "phone", e.target.value)}
                        >
                          <option value="">Select</option>
                          {PHONE_NUMBERS.map(pn => (
                            <option key={pn.value} value={pn.value}>{pn.label}</option>
                          ))}
                        </select>
                        <datalist id={`phone-options-${idx}`}>
                          {PHONE_NUMBERS.map(pn => (
                            <option key={pn.value} value={pn.value}>{pn.label}</option>
                          ))}
                        </datalist>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {/* Add another user / Import from CSV */}
        <div className="flex items-center gap-8 mt-6">
          <button
            className="flex items-center gap-2 text-black text-base font-medium hover:underline"
            type="button"
            onClick={handleAddUser}
          >
            <Plus className="w-5 h-5" />
            Add another user
          </button>
          <button
            className="flex items-center gap-2 text-black text-base font-medium hover:underline"
            type="button"
            tabIndex={0}
          >
            <Upload className="w-5 h-5" />
            Import from CSV
          </button>
        </div>
      </div>
    );
  }

  // Step 3: Configure users (unchanged)
  function renderStep3() {
    // ... unchanged ...
    // (omitted for brevity, see previous code)
    return (
      <div className="flex-1 overflow-auto px-8 py-8 flex flex-col items-center">
        <div className="w-full max-w-xl">
          <h1 className="text-3xl font-bold mb-8 text-center">3. Configure users</h1>
          <div className="mb-6 text-lg text-gray-900 font-medium">Select user preferences</div>
          <div className="flex flex-col gap-5">
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="product-template">Product settings template</label>
              <select
                id="product-template"
                className="w-full border border-gray-300 rounded px-3 py-2 text-base"
                value={productTemplate}
                onChange={e => setProductTemplate(e.target.value)}
              >
                {PRODUCT_TEMPLATES.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="admin-role">Admin role</label>
              <select
                id="admin-role"
                className="w-full border border-gray-300 rounded px-3 py-2 text-base"
                value={adminRole}
                onChange={e => setAdminRole(e.target.value)}
              >
                {ADMIN_ROLES.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="user-group">Member of following user groups</label>
              <select
                id="user-group"
                className="w-full border border-gray-300 rounded px-3 py-2 text-base text-gray-400"
                value={userGroup}
                onChange={e => setUserGroup(e.target.value)}
              >
                <option value="">Select user groups</option>
                {USER_GROUPS.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="language">Language</label>
              <select
                id="language"
                className="w-full border border-gray-300 rounded px-3 py-2 text-base"
                value={language}
                onChange={e => setLanguage(e.target.value)}
              >
                {LANGUAGES.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="timezone">Time zone</label>
              <select
                id="timezone"
                className="w-full border border-gray-300 rounded px-3 py-2 text-base"
                value={timezone}
                onChange={e => setTimezone(e.target.value)}
              >
                {TIMEZONES.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-2">
              <input
                id="send-welcome"
                type="checkbox"
                checked={sendWelcome}
                onChange={e => setSendWelcome(e.target.checked)}
                className="w-5 h-5 accent-blue-600"
              />
              <label htmlFor="send-welcome" className="text-base font-medium">Send welcome email</label>
            </div>
            <div>
              <select
                className="w-full border border-gray-300 rounded px-3 py-2 text-base"
                value={welcomeEmail}
                onChange={e => setWelcomeEmail(e.target.value)}
              >
                {WELCOME_EMAILS.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
            <div className="text-right">
              <button className="text-black underline text-base font-medium" type="button" tabIndex={0}>
                Show preview
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[120] flex flex-col bg-white" style={{ minHeight: "100vh", minWidth: "100vw" }}>
      {/* Header */}
      <div className="flex items-center h-16 px-8 border-b border-gray-200">
        <h2 className="text-2xl font-semibold">Add users</h2>
        <button
          className="ml-auto p-2 rounded hover:bg-gray-100"
          aria-label="Close"
          onClick={onClose}
        >
          <X className="w-6 h-6 text-black" />
        </button>
      </div>
      {/* Progress bar */}
      <div className="w-full h-2 bg-gray-100">
        <div className="h-2 bg-black transition-all" style={{ width: progress }} />
      </div>
      {/* Main content */}
      {step === 1 ? renderStep1() : step === 2 ? renderStep2() : renderStep3()}
      {/* Sticky footer */}
      <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-between items-center px-8 py-4 z-10">
        <div>
          {step > 1 && (
            <button
              className="flex items-center gap-2 text-black text-base font-medium hover:underline"
              type="button"
              onClick={() => {
                setStep(step - 1);
                setShowValidation(false);
              }}
            >
              <ChevronLeft className="w-5 h-5" />
              Back
            </button>
          )}
        </div>
        {step === 2 ? (
          <button
            className={`rounded px-6 py-2 text-lg font-medium bg-black text-white hover:bg-gray-900`}
            type="button"
            onClick={handleNextStep2}
          >
            Next
          </button>
        ) : step < 3 ? (
          <button
            className="bg-black text-white rounded px-6 py-2 text-lg font-medium hover:bg-gray-900"
            type="button"
            onClick={() => setStep(step + 1)}
          >
            Next
          </button>
        ) : (
          <button
            className="bg-black text-white rounded px-6 py-2 text-lg font-medium hover:bg-gray-900"
            type="button"
            onClick={onClose}
          >
            Add user
          </button>
        )}
      </div>
    </div>
  );
}