import * as React from "react";
import { LoaderCircle } from "lucide-react";

import { cn } from "./utils";

/** Announces itself as "Loading". Inside a labelled button pass `aria-hidden`. */
const Spinner = ({ className, ...props }: React.ComponentProps<typeof LoaderCircle>) => (
  <LoaderCircle
    data-slot="spinner"
    role={props["aria-hidden"] ? undefined : "status"}
    aria-label={props["aria-hidden"] ? undefined : "Loading"}
    className={cn("size-4 animate-spin", className)}
    {...props}
  />
);

export { Spinner };
