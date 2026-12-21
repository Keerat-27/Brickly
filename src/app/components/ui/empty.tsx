import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "./utils";

/** What a list, table or page shows before it has anything in it. */
const Empty = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div
    data-slot="empty"
    className={cn(
      "flex min-w-0 flex-col items-center justify-center gap-5 rounded-xl px-6 py-12 text-center text-balance",
      className,
    )}
    {...props}
  />
);

const EmptyHeader = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div
    data-slot="empty-header"
    className={cn("flex max-w-md flex-col items-center gap-1.5", className)}
    {...props}
  />
);

const emptyMediaVariants = cva("mb-2 flex shrink-0 items-center justify-center", {
  variants: {
    variant: {
      default: "",
      icon: "size-11 rounded-xl bg-muted text-muted-foreground [&_svg:not([class*='size-'])]:size-5",
    },
  },
  defaultVariants: { variant: "default" },
});

const EmptyMedia = ({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof emptyMediaVariants>) => (
  <div
    data-slot="empty-media"
    className={cn(emptyMediaVariants({ variant }), className)}
    {...props}
  />
);

const EmptyTitle = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div
    data-slot="empty-title"
    className={cn("font-heading text-lg font-semibold tracking-tight", className)}
    {...props}
  />
);

const EmptyDescription = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div
    data-slot="empty-description"
    className={cn("text-sm leading-relaxed text-muted-foreground", className)}
    {...props}
  />
);

/** Buttons that fill the empty space, or a hint about when it fills itself. */
const EmptyContent = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div
    data-slot="empty-content"
    className={cn("flex flex-wrap items-center justify-center gap-2 text-sm", className)}
    {...props}
  />
);

export {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
  emptyMediaVariants,
};
