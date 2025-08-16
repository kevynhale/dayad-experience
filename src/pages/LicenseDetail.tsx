import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { X, ArrowLeft } from 'lucide-react';
import { GoToGLogoIcon } from '@/components/icons/GoToGLogoIcon';

export default function LicenseDetail() {
  const { licenseName } = useParams<{ licenseName: string }>();
  const navigate = useNavigate();

  return (
    <div className="fixed inset-0 z-[200] bg-black/75 flex items-center justify-center">
      <div className="bg-white w-full h-full max-w-5xl max-h-[90vh] rounded-2xl shadow-2xl border border-gray-200 flex flex-col">
        <header className="flex items-center justify-between p-6 border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-gray-100">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <GoToGLogoIcon className="w-8 h-8" />
            <div>
              <h1 className="text-2xl font-bold">{decodeURIComponent(licenseName || 'Details')}</h1>
              <p className="text-sm text-gray-500">License & Add-on Details</p>
            </div>
          </div>
          <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-gray-100">
            <X className="w-6 h-6" />
          </button>
        </header>

        <main className="flex-1 overflow-y-auto p-8">
          <div className="flex items-center justify-center h-full text-gray-500">
            <p>Details for {decodeURIComponent(licenseName || 'this item')} will be displayed here.</p>
          </div>
        </main>
      </div>
    </div>
  );
}