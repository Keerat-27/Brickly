"use client";

import * as React from "react";
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "./utils";
import { toggleVariants } from "./toggle";

type ToggleGroupVariants = VariantProps<typeof toggleVariants>;

const ToggleGroupContext = React.createContext<ToggleGroupVariants>({
  size: "default",
  variant: "default",
});

/**
 * `default` is a segmented control and matches `TabsList`: a muted track whose
 * selected segment is a raised card. `outline` joins bordered toggles into one bar.
 */
const toggleGroupVariants = cva("group/toggle-group flex w-fit items-center", {
  variants: {
    variant: {
      default: "rounded-lg bg-muted p-[3px] text-muted-foreground",
      outline: "rounded-md shadow-xs",
    },
    size: {
      default: "h-9",
      sm: "h-8",
      lg: "h-10",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

const segmentClassName =
  "h-full min-w-0 flex-1 rounded-md border border-transparent bg-transparent px-2.5 text-muted-foreground hover:bg-transparent hover:text-foreground data-[state=on]:bg-card data-[state=on]:text-foreground data-[state=on]:shadow-sm dark:data-[state=on]:border-input dark:data-[state=on]:bg-input/40";

const joinedClassName =
  "min-w-0 flex-1 rounded-none border-l-0 shadow-none first:rounded-l-md first:border-l last:rounded-r-md focus-visible:z-10";

const ToggleGroup = ({
  className,
  variant,
  size,
  children,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Root> &
  ToggleGroupVariants) => {
  return (
    <ToggleGroupPrimitive.Root
      data-slot="toggle-group"
      data-variant={variant ?? "default"}
      data-size={size ?? "default"}
      className={cn(toggleGroupVariants({ variant, size }), className)}
      {...props}
    >
      <ToggleGroupContext.Provider value={{ variant, size }}>
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive.Root>
  );
};

const ToggleGroupItem = ({
  className,
  children,
  variant,
  size,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Item> &
  ToggleGroupVariants) => {
  const context = React.useContext(ToggleGroupContext);
  const resolvedVariant = context.variant ?? variant ?? "default";
  const resolvedSize = context.size ?? size ?? "default";

  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      data-variant={resolvedVariant}
      data-size={resolvedSize}
      className={cn(
        toggleVariants({ variant: resolvedVariant, size: resolvedSize }),
        resolvedVariant === "outline" ? joinedClassName : segmentClassName,
        className,
      )}
      {...props}
    >
      {children}
    </ToggleGroupPrimitive.Item>
  );
};

export { ToggleGroup, ToggleGroupItem, toggleGroupVariants };
