import { Plant } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Brand({
  href = "/",
  className,
}: {
  href?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 font-semibold text-foreground",
        className,
      )}
    >
      <Plant size={20} weight="regular" aria-hidden />
      FarmLog
    </Link>
  );
}
