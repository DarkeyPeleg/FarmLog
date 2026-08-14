import Link from "next/link";
import { Brand } from "@/components/brand";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center gap-4 px-4">
      <Brand />
      <p className="text-muted-foreground">That page was not found.</p>
      <Link href="/" className={buttonVariants()}>
        Home
      </Link>
    </div>
  );
}
