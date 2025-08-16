import { Info, X } from "lucide-react";
import React, { useState } from "react";

type InfoBannerProps = {
  children: React.ReactNode;
  className?: string;
  onClose?: () => void;
};

export function InfoBanner({ children, className = "", onClose }: InfoBannerProps) {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  const handleClose = () => {
    setVisible(false);
    if (onClose) onClose();
  };

  return (
    <div
      className={`flex items-center gap-3 w-full bg-gray-50 rounded-lg px-3 py-2 mb-4 relative min-h-[2.5rem] ring-1 ring-inset ring-gray-200 ${className}`}
      role="status"
      aria-live="polite"
    >
      <Info className="w-6 h-6 text-black flex-shrink-0" />
      <div className="text-sm text-gray-900 flex-1">{children}</div>
      {onClose && (
        <button
          type="button"
          onClick={handleClose}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded hover:bg-gray-200 focus:outline-none"
          aria-label="Close"
        >
          <X className="w-4 h-4 text-black" />
        </button>
      )}
    </div>
  );
}