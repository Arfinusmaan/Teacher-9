import * as React from "react";
import { cn } from "@/lib/utils";

const Command = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex h-full w-full flex-col overflow-hidden rounded-md bg-white", className)}
    {...props}
  />
));
Command.displayName = "Command";

export { Command };
