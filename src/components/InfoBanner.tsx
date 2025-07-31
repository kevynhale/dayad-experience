import { Info } from "lucide-react";
import React from "react";

type InfoBannerProps = {
  children: React.ReactNode;
  className?: string;
};

export function InfoBanner({ children, className = "" }: InfoBannerProps) {
  return (
    <div
      className={`flex items-center gap-3 w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 mb-4 ${className}`}
      role="status"
      aria-live="polite"
    >
      <Info className="w-5 h-5 text-blue-600 flex-shrink-0" />
      <div className="text-sm text-gray-900">{children}</div>
    </div>
  );
}