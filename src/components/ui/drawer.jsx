import * as React from "react";
import { cn } from "@/lib/utils";

const Drawer = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-white shadow-lg", className)}
    {...props}
  />
));
Drawer.displayName = "Drawer";

export { Drawer };
