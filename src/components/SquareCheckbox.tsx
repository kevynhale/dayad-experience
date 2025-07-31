import * as React from "react";
import { Checkbox as ShadcnCheckbox, CheckboxProps } from "@/components/ui/checkbox";

// This component applies a blue color when checked, and a blue box with a white line when indeterminate.
export const SquareCheckbox = React.forwardRef<
  React.ElementRef<typeof ShadcnCheckbox>,
  CheckboxProps
>(({ className, indeterminate, iconClassName, ...props }, ref) => (
  <div className="relative w-6 h-6">
    <ShadcnCheckbox
      ref={ref}
      className={[
        "w-6 h-6 rounded border border-gray-300 bg-white",
        "data-[state=checked]:bg-[#316be8] data-[state=checked]:border-[#316be8]",
        "data-[state=checked]:text-white data-[state=checked]:shadow-none",
        "focus:ring-2 focus:ring-[#316be8]/40 focus:ring-offset-0",
        "transition-colors duration-100",
        indeterminate
          ? "bg-[#316be8] border-[#316be8] text-white"
          : "",
        className,
      ].join(" ")}
      icon={undefined} // Hide default icon
      iconClassName={iconClassName || "w-4 h-4"}
      indeterminate={indeterminate}
      {...props}
    />
    {indeterminate && (
      <span
        className="pointer-events-none absolute left-1/2 top-1/2"
        style={{
          width: "16px", // about 66% of 24px (w-6)
          height: "2px",
          background: "white",
          borderRadius: "2px",
          transform: "translate(-50%, -50%)",
          display: "block",
        }}
      />
    )}
  </div>
));
SquareCheckbox.displayName = "SquareCheckbox";