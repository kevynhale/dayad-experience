import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { X, ArrowLeft } from 'lucide-react';
import { GoToGLogoIcon } from '@/components/icons/GoToGLogoIcon';

const ALL_RESOURCES = ['Inbox', 'Shared Voicemail Box', 'Ring Group', 'Call Queue', 'Meetings'];

export default function ResourceDetail() {
  const { resourceName: encodedResourceName } = useParams<{ resourceName: string }>();
  const resourceName = decodeURIComponent(encodedResourceName || '');
  const navigate = useNavigate();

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
              <h1 className="text-2xl font-bold">{resourceName || 'Details'}</h1>
              <p className="text-sm text-gray-500">Resource Details</p>
            </div>
          </div>
          <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-gray-100">
            <X className="w-6 h-6" />
          </button>
        </header>

        <div className="flex flex-1 min-h-0">
          {/* Sidebar */}
          <aside className="w-64 border-r border-gray-200 flex-shrink-0 overflow-y-auto">
            <div className="p-4">
              <h2 className="text-lg font-semibold mb-2">Resources</h2>
              <nav className="flex flex-col gap-1">
                {ALL_RESOURCES.map(item => (
                  <Link
                    key={item}
                    to={`/resource-detail/${encodeURIComponent(item)}`}
                    className={`px-3 py-2 rounded-md text-sm font-medium ${
                      resourceName === item ? 'bg-gray-100 text-black' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {item}
                  </Link>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 overflow-y-auto p-8">
            <div className="flex items-center justify-center h-full text-gray-500">
              <p>Details for {resourceName} will be displayed here.</p>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}