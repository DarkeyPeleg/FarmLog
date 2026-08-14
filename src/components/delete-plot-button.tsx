"use client";

import { useState } from "react";
import { deletePlotAction } from "@/actions/plots";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export function DeletePlotButton({
  plotId,
  plotName,
}: {
  plotId: string;
  plotName: string;
}) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onDelete() {
    setPending(true);
    setError(null);
    const result = await deletePlotAction(plotId);
    if (result?.error) {
      setError(result.error);
      setPending(false);
    }
  }

  return (
    <>
      <Button variant="destructive" onClick={() => setOpen(true)}>
        Delete plot
      </Button>
      {open ? (
        <div className="fixed inset-0 z-40 flex items-end justify-center bg-foreground/40 p-4 md:items-center">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-plot-title"
            className="w-full max-w-md rounded-md border border-border bg-card p-5 shadow-[0_8px_24px_rgb(26_36_28_/_0.10)]"
          >
            <h2 id="delete-plot-title" className="text-lg font-semibold">
              Delete {plotName}?
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              This removes the plot, its activities, and its harvests.
            </p>
            {error ? (
              <Alert variant="destructive" className="mt-3">
                {error}
              </Alert>
            ) : null}
            <div className="mt-4 flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => setOpen(false)}
                disabled={pending}
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={onDelete}
                disabled={pending}
              >
                {pending ? "Saving" : "Delete plot"}
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
