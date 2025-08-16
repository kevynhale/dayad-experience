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

  const bannerStyle: React.CSSProperties = {
    backgroundColor: 'var(--goto-surface-color-secondary)',
    boxShadow: 'inset 0 0 0 1px var(--goto-border-color-default)',
    minHeight: 'var(--goto-spacing-08)',
    borderRadius: 'var(--goto-radius-medium)',
    padding: 'calc(var(--goto-spacing-02)) calc(var(--goto-spacing-03))',
    gap: 'var(--goto-spacing-03)',
    color: 'var(--goto-type-color-default)',
  };

  const iconStyle: React.CSSProperties = {
    width: 'var(--goto-spacing-06)',
    height: 'var(--goto-spacing-06)',
    flexShrink: 0,
  };

  return (
    <div
      style={bannerStyle}
      className={`flex items-center w-full mb-8 relative ${className}`}
      role="status"
      aria-live="polite"
    >
      <Info style={iconStyle} className="text-black" />
      <div className="text-sm text-gray-900 flex-1">{children}</div>
      {onClose && (
        <button
          type="button"
          onClick={handleClose}
          className="p-1 rounded hover:bg-gray-200 focus:outline-none"
          style={{
            position: 'absolute',
            right: 'var(--goto-spacing-03)',
            top: '50%',
            transform: 'translateY(-50%)',
          }}
          aria-label="Close"
        >
          <X className="w-4 h-4 text-black" />
        </button>
      )}
    </div>
  );
}