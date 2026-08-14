import { cn } from "@/lib/utils";

export function KpiStat({
  label,
  value,
  tone = "default",
}: {
  label: string;
  value: string;
  tone?: "default" | "profit" | "loss";
}) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <p className="text-[12px] text-muted-foreground">{label}</p>
      <p
        className={cn(
          "mt-2 font-mono text-[28px] font-semibold tabular-nums leading-none tracking-tight md:text-[32px]",
          tone === "profit" && "text-primary",
          tone === "loss" && "text-destructive",
        )}
      >
        {value}
      </p>
    </div>
  );
}
