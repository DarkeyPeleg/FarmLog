"use client";

import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export default function DashboardError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-col gap-4">
      <Alert variant="destructive">Could not load dashboard.</Alert>
      <Button onClick={reset} className="w-fit">
        Retry
      </Button>
    </div>
  );
}
