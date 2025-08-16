import React from 'react';
import { Lock } from 'lucide-react';

type BrowserFrameProps = {
  children: React.ReactNode;
  url?: string;
};

export function BrowserFrame({ children, url = "https://app.goto.com/phone" }: BrowserFrameProps) {
  return (
    <div className="flex flex-col h-full bg-gray-100 p-4">
      <div className="bg-white rounded-t-lg shadow-lg flex-1 flex flex-col min-h-0">
        {/* Browser Header */}
        <div className="flex items-center p-2 border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <div className="flex-1 mx-4">
            <div className="bg-gray-100 rounded-full px-4 py-1.5 text-sm text-gray-600 flex items-center">
              <Lock className="w-3 h-3 mr-2 text-gray-500" />
              <span>{url}</span>
            </div>
          </div>
        </div>
        {/* Browser Content */}
        <div className="flex-1 min-h-0">
          {children}
        </div>
      </div>
    </div>
  );
}