import * as React from "react";
import { Slot } from "radix-ui";
import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";

import { cn } from "./utils";

/**
 * A row of figures that share one surface, split by hairlines instead of each
 * number getting its own box. Columns follow the container, not the viewport.
 */
const StatGroup = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div
    data-slot="stat-group"
    className={cn(
      "grid grid-cols-[repeat(auto-fit,minmax(min(100%,11rem),1fr))] gap-px overflow-hidden rounded-xl border bg-border shadow-xs *:data-[slot=stat]:rounded-none *:data-[slot=stat]:border-0 *:data-[slot=stat]:shadow-none",
      className,
    )}
    {...props}
  />
);

/** One figure. With `asChild` it can be a button or link and gains hover and focus states. */
const Stat = ({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"div"> & { asChild?: boolean }) => {
  const Comp = asChild ? Slot.Root : "div";

  return (
    <Comp
      data-slot="stat"
      className={cn(
        "flex min-w-0 flex-col items-start gap-1 rounded-xl border bg-card px-5 py-4 text-left text-card-foreground shadow-xs outline-none",
        asChild &&
          "cursor-pointer transition-colors hover:bg-accent/60 focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-inset",
        className,
      )}
      {...props}
    />
  );
};

const StatLabel = ({ className, ...props }: React.ComponentProps<"span">) => (
  <span
    data-slot="stat-label"
    className={cn(
      "flex items-center gap-1.5 text-sm font-normal text-muted-foreground [&_svg]:size-4 [&_svg]:shrink-0",
      className,
    )}
    {...props}
  />
);

const StatValue = ({ className, ...props }: React.ComponentProps<"span">) => (
  <span
    data-slot="stat-value"
    className={cn(
      "font-heading text-3xl leading-tight font-semibold tracking-tight tabular-nums",
      className,
    )}
    {...props}
  />
);

const StatHint = ({ className, ...props }: React.ComponentProps<"span">) => (
  <span
    data-slot="stat-hint"
    className={cn("text-xs font-normal text-muted-foreground", className)}
    {...props}
  />
);

const TREND_ICON = { up: ArrowUpRight, down: ArrowDownRight, flat: ArrowRight };
const TREND_LABEL = { up: "Up", down: "Down", flat: "No change" };

/**
 * A change against an earlier period. `trend` is the direction and `good` says
 * whether that direction is welcome, so a falling error rate can read as good.
 */
const StatDelta = ({
  className,
  trend,
  good,
  children,
  ...props
}: React.ComponentProps<"span"> & {
  trend: "up" | "down" | "flat";
  good?: boolean;
}) => {
  const Icon = TREND_ICON[trend];
  const welcome = trend === "flat" ? undefined : (good ?? trend === "up");

  return (
    <span
      data-slot="stat-delta"
      data-trend={trend}
      className={cn(
        "inline-flex items-center gap-1 text-xs font-medium tabular-nums [&_svg]:size-3.5",
        welcome === undefined && "text-muted-foreground",
        welcome === true && "text-success",
        welcome === false && "text-destructive",
        className,
      )}
      {...props}
    >
      <Icon aria-hidden />
      <span className="sr-only">{TREND_LABEL[trend]}</span>
      {children}
    </span>
  );
};

export { Stat, StatGroup, StatLabel, StatValue, StatHint, StatDelta };
