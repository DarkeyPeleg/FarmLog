"use client";

import { useTransition } from "react";
import { setPlotStatusAction } from "@/actions/plots";
import { Button } from "@/components/ui/button";
import type { PlotStatus } from "@/db/schema";

export function PlotStatusButton({
  plotId,
  status,
}: {
  plotId: string;
  status: PlotStatus;
}) {
  const [pending, start] = useTransition();
  const unused = status === "inactive" || status === "archived";

  return (
    <Button
      variant="outline"
      disabled={pending}
      onClick={() =>
        start(() =>
          setPlotStatusAction(plotId, unused ? "active" : "inactive"),
        )
      }
    >
      {pending ? "Saving" : unused ? "Set active" : "Set inactive"}
    </Button>
  );
}
