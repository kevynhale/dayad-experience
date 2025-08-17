import React from "react";

type WorkspaceLabelProps = {
  children: React.ReactNode;
  color?: "gray" | "green" | "orange" | "red" | "blue" | "purple" | "yellow";
  className?: string;
  icon?: React.ReactNode;
};

const COLOR_CLASSES: Record<string, string> = {
  gray: "bg-gray-100 text-gray-900 border border-gray-200",
  green: "bg-green-50 text-green-800 border border-green-200",
  orange: "bg-orange-50 text-orange-800 border border-orange-200",
  red: "bg-red-50 text-red-700 border border-red-200",
  blue: "bg-blue-50 text-blue-800 border border-blue-200",
  purple: "bg-purple-50 text-purple-800 border border-purple-200",
  yellow: "bg-yellow-50 text-yellow-800 border border-yellow-200",
};

export function WorkspaceLabel({
  children,
  color = "gray",
  className = "",
  icon,
}: WorkspaceLabelProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide ${COLOR_CLASSES[color]} ${className}`}
      style={{
        fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
        letterSpacing: "0.03em",
        minHeight: 24,
        minWidth: 0,
        lineHeight: 1.2,
      }}
    >
      {icon && <span className="mr-1">{icon}</span>}
      {children}
    </span>
  );
}