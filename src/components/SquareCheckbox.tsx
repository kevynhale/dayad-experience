import * as React from "react";
import { Checkbox as ShadcnCheckbox, CheckboxProps } from "@/components/ui/checkbox";

// This component applies a blue color when checked, but keeps the rest of the style unchanged.
export const SquareCheckbox = React.forwardRef<
  React.ElementRef<typeof ShadcnCheckbox>,
  CheckboxProps
>(({ className, ...props }, ref) => (
  <ShadcnCheckbox
    ref={ref}
    className={[
      "w-6 h-6 rounded border border-gray-300 bg-white data-[state=checked]:bg-[#316be8] data-[state=checked]:border-[#316be8]",
      "data-[state=checked]:text-white data-[state=checked]:shadow-none",
      "focus:ring-2 focus:ring-[#316be8]/40 focus:ring-offset-0",
      "transition-colors duration-100",
      className,
    ].join(" ")}
    iconClassName="w-4 h-4"
    {...props}
  />
));
SquareCheckbox.displayName = "SquareCheckbox";