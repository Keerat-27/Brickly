import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "./utils";

const statusDotVariants = cva("relative inline-flex size-2 shrink-0 rounded-full", {
  variants: {
    variant: {
      default: "bg-primary",
      success: "bg-success",
      warning: "bg-warning",
      destructive: "bg-destructive",
      info: "bg-info",
      muted: "bg-muted-foreground/50",
    },
  },
  defaultVariants: { variant: "muted" },
});

/**
 * A status light. Colour alone is not readable by everyone, so put the status in
 * words next to it, or pass `label` when there is no room for text.
 */
const StatusDot = ({
  className,
  variant,
  pulse = false,
  label,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof statusDotVariants> & { pulse?: boolean; label?: string }) => (
  <span
    data-slot="status-dot"
    role={label ? "img" : undefined}
    aria-label={label}
    aria-hidden={label ? undefined : true}
    className={cn(statusDotVariants({ variant }), className)}
    {...props}
  >
    {pulse && (
      <span className="absolute inset-0 animate-ping rounded-full bg-inherit opacity-60 motion-reduce:hidden" />
    )}
  </span>
);

export { StatusDot, statusDotVariants };
