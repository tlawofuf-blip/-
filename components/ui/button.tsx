"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { playClickSound } from "@/lib/sound/click";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-control text-[15px] font-semibold transition-opacity disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        default: "bg-primary text-white hover:opacity-90",
        outline: "border border-black/10 bg-white text-ink hover:border-black/20",
        ghost: "bg-transparent text-ink hover:bg-black/5",
      },
      size: {
        default: "h-12 w-full px-5",
        sm: "h-9 px-3 text-[13px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, onClick, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      onClick={(event) => {
        playClickSound();
        onClick?.(event);
      }}
      {...props}
    />
  ),
);
Button.displayName = "Button";

export { Button, buttonVariants };
