import * as React from "react";
import { cn } from "@/lib/utils";

const ContextMenu = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("absolute z-50 min-w-[8rem] overflow-hidden rounded-md border bg-white p-1 shadow-md", className)}
    {...props}
  />
));
ContextMenu.displayName = "ContextMenu";

export { ContextMenu };
