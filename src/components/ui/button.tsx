import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#183A63] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 cursor-pointer select-none",
  {
    variants: {
      variant: {
        default:
          "bg-[#183A63] text-white hover:bg-[#1E497D] shadow-sm active:scale-[0.98]",
        navy:
          "bg-[#183A63] text-white hover:bg-[#1E497D] shadow-sm active:scale-[0.98]",
        navyOnDark:
          "bg-[#183A63] text-white border border-[#DCE7F2]/30 hover:bg-[#1E497D] hover:border-[#DCE7F2]/50 shadow-sm active:scale-[0.98]",
        softBlue:
          "bg-[#DCE7F2] text-[#101114] hover:bg-[#CBDCEB] shadow-sm active:scale-[0.98]",
        cocoa:
          "bg-[#542D29] text-white hover:bg-[#442320] shadow-sm active:scale-[0.98]",
        outline:
          "border border-[#183A63] text-[#183A63] hover:bg-[#183A63]/8 active:scale-[0.98]",
        outlineLight:
          "border border-[#DCE7F2]/35 text-[#F5F0E8] hover:border-[#DCE7F2] hover:bg-[#DCE7F2]/10 active:scale-[0.98]",
        outlineCocoa:
          "border border-[#542D29]/30 text-[#542D29] hover:border-[#542D29] hover:bg-[#542D29]/5 active:scale-[0.98]",
        whatsapp:
          "bg-[#25D366] text-white hover:bg-[#20ba5a] shadow-sm active:scale-[0.98]",
      },
      size: {
        default: "min-h-[44px] h-11 px-6 text-sm",
        sm: "min-h-[40px] h-10 px-4 text-xs",
        lg: "min-h-[48px] h-12 px-8 text-base",
        xl: "min-h-[52px] h-[52px] px-9 text-base",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
