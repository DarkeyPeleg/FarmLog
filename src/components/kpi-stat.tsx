import { cn } from "@/lib/utils";

export function KpiStat({
  label,
  value,
  tone = "default",
  embedded = false,
  className,
}: {
  label: string;
  value: string;
  tone?: "default" | "profit" | "loss";
  embedded?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "bg-card p-4",
        !embedded && "rounded-md border border-border",
        className,
      )}
    >
      <p className="text-[12px] text-muted-foreground">{label}</p>
      <p
        className={cn(
          "mt-2 font-mono font-semibold tabular-nums leading-none tracking-tight",
          embedded
            ? "text-[22px] md:text-[24px]"
            : "text-[28px] md:text-[32px]",
          tone === "profit" && "text-primary",
          tone === "loss" && "text-destructive",
        )}
      >
        {value}
      </p>
    </div>
  );
}
