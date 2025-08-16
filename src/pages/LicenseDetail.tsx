import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { X, ArrowLeft } from 'lucide-react';
import { GoToGLogoIcon } from '@/components/icons/GoToGLogoIcon';
import { productDetails, Product } from '@/components/ProductLabel';

const LICENSES_AND_ADDONS = [
  { name: 'GTC Standard', type: 'License' },
  { name: 'CCaaS', type: 'License' },
  { name: 'Customer Engagement', type: 'Add-on' },
  { name: 'Advanced Analytics', type: 'Add-on' },
  { name: 'AI Receptionist', type: 'Add-on' },
  { name: 'Integrations', type: 'Add-on' },
  { name: 'Webinars', type: 'Add-on' },
  { name: 'Meetings', type: 'Add-on' },
  { name: 'Attendant Console', type: 'Add-on' },
];

const productLabelMapping: Record<string, any> = {
  'GTC Standard': 'Phone',
  'CCaaS': 'Phone',
  'Customer Engagement': 'Customer Engagement Pro',
  'Advanced Analytics': 'Advanced Reporting and Analytics',
  'AI Receptionist': 'AI Receptionist',
  'Integrations': 'Integrations',
  'Webinars': 'GoTo Webinar',
  'Meetings': 'Meetings',
  'Attendant Console': 'Attendant Console',
};

export default function LicenseDetail() {
  const { licenseName: encodedLicenseName } = useParams<{ licenseName: string }>();
  const licenseName = decodeURIComponent(encodedLicenseName || '');
  const navigate = useNavigate();

  const productLabel = productLabelMapping[licenseName];
  const details = productLabel ? productDetails[productLabel as Product] : null;
  const Icon = details ? details.icon : null;

  return (
    <div className="fixed inset-0 z-[200] bg-black/75 flex items-center justify-center">
      <div className="bg-white w-full h-full max-w-5xl max-h-[90vh] rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden">
        <header className="flex items-center justify-between p-6 border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-gray-100">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <GoToGLogoIcon className="w-8 h-8" />
            <div>
              <h1 className="text-2xl font-bold">{licenseName || 'Details'}</h1>
              <p className="text-sm text-gray-500">License & Add-on Details</p>
            </div>
          </div>
          <button onClick={() => navigate("/goto-workspace")} className="p-2 rounded-full hover:bg-gray-100">
            <X className="w-6 h-6" />
          </button>
        </header>

        <div className="flex flex-1 min-h-0">
          {/* Sidebar */}
          <aside className="w-64 border-r border-gray-200 flex-shrink-0 overflow-y-auto">
            <div className="p-4">
              <h2 className="text-lg font-semibold mb-2">Licenses</h2>
              <nav className="flex flex-col gap-1">
                {LICENSES_AND_ADDONS.filter(item => item.type === 'License').map(item => (
                  <Link
                    key={item.name}
                    to={`/goto-workspace/license-detail/${encodeURIComponent(item.name)}`}
                    className={`px-3 py-2 rounded-md text-sm font-medium ${
                      licenseName === item.name ? 'bg-gray-100 text-black' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>
              <h2 className="text-lg font-semibold mt-4 mb-2">Add-ons</h2>
              <nav className="flex flex-col gap-1">
                {LICENSES_AND_ADDONS.filter(item => item.type === 'Add-on').map(item => (
                  <Link
                    key={item.name}
                    to={`/goto-workspace/license-detail/${encodeURIComponent(item.name)}`}
                    className={`px-3 py-2 rounded-md text-sm font-medium ${
                      licenseName === item.name ? 'bg-gray-100 text-black' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 overflow-y-auto">
            {details && Icon && (
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: details.color }}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">{details.title}</h2>
                    <p className="text-xl text-gray-600 mt-1">{details.description}</p>
                  </div>
                </div>
              </div>
            )}
            <div className="p-8">
              <div className="flex items-center justify-center h-full text-gray-500">
                <p>Details for {licenseName} will be displayed here.</p>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}