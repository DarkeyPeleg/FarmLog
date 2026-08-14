"use client";

import { useState } from "react";
import {
  deleteActivityAction,
  deleteHarvestAction,
} from "@/actions/plots";
import { Button } from "@/components/ui/button";

export function DeleteRowButton({
  plotId,
  rowId,
  kind,
  label,
}: {
  plotId: string;
  rowId: string;
  kind: "activity" | "harvest";
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);

  async function onDelete() {
    setPending(true);
    if (kind === "activity") {
      await deleteActivityAction(plotId, rowId);
    } else {
      await deleteHarvestAction(plotId, rowId);
    }
    setOpen(false);
    setPending(false);
  }

  return (
    <>
      <Button variant="ghost" size="sm" onClick={() => setOpen(true)}>
        Delete
      </Button>
      {open ? (
        <div className="fixed inset-0 z-40 flex items-end justify-center bg-foreground/40 p-4 md:items-center">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={`delete-${kind}-title`}
            className="w-full max-w-md rounded-md border border-border bg-card p-5 shadow-[0_8px_24px_rgb(26_36_28_/_0.10)]"
          >
            <h2
              id={`delete-${kind}-title`}
              className="text-lg font-semibold"
            >
              Delete {label}?
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              This cannot be undone.
            </p>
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
                {pending ? "Saving" : "Delete"}
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
