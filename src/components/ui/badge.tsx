import { cn } from "@/lib/utils";

export function Badge({
  className,
  variant = "muted",
  ...props
}: React.ComponentProps<"span"> & {
  variant?: "muted" | "forest" | "outline";
}) {
  return (
    <span
      className={cn(
        "inline-flex min-h-7 items-center rounded-[6px] px-2 text-xs font-medium",
        variant === "forest" && "bg-secondary text-primary",
        variant === "muted" && "bg-secondary text-foreground",
        variant === "outline" && "border border-border text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}
