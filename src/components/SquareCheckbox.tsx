import * as React from "react";
import { Checkbox as ShadcnCheckbox } from "@/components/ui/checkbox";

type CheckboxProps = React.ComponentProps<typeof ShadcnCheckbox>;

// This component applies a blue color when checked, and a blue box with a white line when indeterminate.
export const SquareCheckbox = React.forwardRef<
  React.ElementRef<typeof ShadcnCheckbox>,
  CheckboxProps & { indeterminate?: boolean; iconClassName?: string }
>(({ className, indeterminate, iconClassName, ...props }, ref) => (
  <ShadcnCheckbox
    ref={ref}
    className={[
      "w-6 h-6 rounded border border-gray-300 bg-white flex items-center justify-center relative",
      "data-[state=checked]:bg-[#316be8] data-[state=checked]:border-[#316be8]",
      "data-[state=checked]:text-white data-[state=checked]:shadow-none",
      "focus:ring-2 focus:ring-[#316be8]/40 focus:ring-offset-0",
      "transition-colors duration-100",
      indeterminate
        ? "bg-[#316be8] border-[#316be8] text-white"
        : "",
      className,
    ].join(" ")}
    indeterminate={indeterminate ? true : undefined}
    {...props}
  >
    {indeterminate && (
      <span
        className="absolute left-1/2 top-1/2"
        style={{
          width: "12px",
          height: "2px",
          background: "white",
          borderRadius: "1px",
          transform: "translate(-50%, -50%)",
          display: "block",
        }}
      />
    )}
  </ShadcnCheckbox>
));
SquareCheckbox.displayName = "SquareCheckbox";