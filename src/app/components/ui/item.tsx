import * as React from "react";
import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "./utils";

/**
 * Stacks items. `divided` puts them on one surface with hairlines between,
 * the default leaves them as separate rows.
 */
const ItemGroup = ({
  className,
  divided = false,
  ...props
}: React.ComponentProps<"ul"> & { divided?: boolean }) => (
  <ul
    data-slot="item-group"
    data-divided={divided}
    className={cn(
      "flex min-w-0 flex-col",
      divided
        ? "divide-y overflow-hidden rounded-xl border bg-card shadow-xs [&_[data-slot=item]]:rounded-none"
        : "gap-1",
      className,
    )}
    {...props}
  />
);

const itemVariants = cva(
  "group/item flex w-full min-w-0 flex-wrap items-center rounded-lg border border-transparent text-left text-sm outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-inset",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline: "border-border bg-card shadow-xs",
        muted: "bg-muted/60",
      },
      size: {
        default: "gap-x-4 gap-y-3 px-5 py-4",
        sm: "gap-x-3 gap-y-2 px-3 py-2.5",
      },
      /** For rows that are themselves a link or button. */
      interactive: {
        true: "cursor-pointer hover:bg-accent/60 aria-[current=true]:bg-accent data-[state=active]:bg-accent",
        false: "",
      },
    },
    defaultVariants: { variant: "default", size: "default", interactive: false },
  },
);

const Item = ({
  className,
  variant,
  size,
  interactive,
  asChild = false,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof itemVariants> & { asChild?: boolean }) => {
  const Comp = asChild ? Slot.Root : "div";

  return (
    <Comp
      data-slot="item"
      className={cn(itemVariants({ variant, size, interactive }), className)}
      {...props}
    />
  );
};

const itemMediaVariants = cva(
  "flex shrink-0 items-center justify-center self-start [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "mt-0.5",
        icon: "size-9 rounded-lg bg-muted text-muted-foreground",
        image: "overflow-hidden rounded-lg bg-muted [&_img]:size-full [&_img]:object-cover",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

const ItemMedia = ({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof itemMediaVariants>) => (
  <div
    data-slot="item-media"
    className={cn(itemMediaVariants({ variant }), className)}
    {...props}
  />
);

const ItemContent = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div
    data-slot="item-content"
    className={cn("flex min-w-0 flex-1 basis-48 flex-col gap-0.5", className)}
    {...props}
  />
);

const ItemTitle = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div
    data-slot="item-title"
    className={cn("min-w-0 text-sm leading-snug font-medium", className)}
    {...props}
  />
);

const ItemDescription = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div
    data-slot="item-description"
    className={cn("min-w-0 text-sm font-normal text-muted-foreground", className)}
    {...props}
  />
);

const ItemActions = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div
    data-slot="item-actions"
    className={cn("flex shrink-0 items-center gap-2", className)}
    {...props}
  />
);

export {
  Item,
  ItemGroup,
  ItemMedia,
  ItemContent,
  ItemTitle,
  ItemDescription,
  ItemActions,
  itemVariants,
  itemMediaVariants,
};
