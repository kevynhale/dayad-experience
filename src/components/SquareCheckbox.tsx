import * as React from "react";
import { Checkbox as ShadcnCheckbox, CheckboxProps } from "@/components/ui/checkbox";

// Custom icon for indeterminate state: blue box with white horizontal line
function IndeterminateIcon() {
  return (
    <span className="flex items-center justify-center w-full h-full">
      <span
        className="block w-3 h-0.5 rounded bg-white"
        style={{ background: "white" }}
      />
    </span>
  );
}

// This component applies a blue color when checked, and a blue box with a white line when indeterminate.
export const SquareCheckbox = React.forwardRef<
  React.ElementRef<typeof ShadcnCheckbox>,
  CheckboxProps
>(({ className, indeterminate, iconClassName, ...props }, ref) => (
  <ShadcnCheckbox
    ref={ref}
    className={[
      "w-6 h-6 rounded border border-gray-300 bg-white",
      "data-[state=checked]:bg-[#316be8] data-[state=checked]:border-[#316be8]",
      "data-[state=checked]:text-white data-[state=checked]:shadow-none",
      "focus:ring-2 focus:ring-[#316be8]/40 focus:ring-offset-0",
      "transition-colors duration-100",
      indeterminate
        ? "bg-[#316be8] border-[#316be8] text-white data-[state=indeterminate]:bg-[#316be8] data-[state=indeterminate]:border-[#316be8]"
        : "",
      className,
    ].join(" ")}
    icon={
      indeterminate ? (
        <IndeterminateIcon />
      ) : undefined
    }
    iconClassName={iconClassName || "w-4 h-4"}
    indeterminate={indeterminate}
    {...props}
  />
));
SquareCheckbox.displayName = "SquareCheckbox";