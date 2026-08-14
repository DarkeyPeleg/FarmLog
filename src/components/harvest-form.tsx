"use client";

import { useActionState } from "react";
import { createHarvestAction } from "@/actions/harvests";
import { Field, fieldInvalid, MoneyInput } from "@/components/form-field";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { UnitOfMeasure } from "@/db/schema";
import { todayIso } from "@/lib/utils";

export function HarvestForm({
  plotId,
  unit,
}: {
  plotId: string;
  unit: UnitOfMeasure;
}) {
  const [state, action, pending] = useActionState(
    createHarvestAction.bind(null, plotId),
    undefined,
  );
  const errors = state?.fieldErrors ?? {};

  return (
    <form action={action} className="flex max-w-lg flex-col gap-4">
      {state?.error ? <Alert variant="destructive">{state.error}</Alert> : null}
      <Field
        id="quantity"
        label="Quantity"
        hint={`Use ${unit} for this plot.`}
        error={errors.quantity?.[0]}
      >
        <div className="relative">
          <Input
            id="quantity"
            name="quantity"
            type="number"
            inputMode="decimal"
            step="0.01"
            min="0.01"
            required
            className="pr-16 font-mono tabular-nums"
            {...fieldInvalid("quantity", errors.quantity?.[0])}
          />
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
            {unit}
          </span>
        </div>
      </Field>
      <Field
        id="marketPricePerUnit"
        label={`Market price per ${unit}`}
        error={errors.marketPricePerUnit?.[0]}
      >
        <MoneyInput
          id="marketPricePerUnit"
          name="marketPricePerUnit"
          required
          {...fieldInvalid("marketPricePerUnit", errors.marketPricePerUnit?.[0])}
        />
      </Field>
      <Field id="harvestDate" label="Date" error={errors.harvestDate?.[0]}>
        <Input
          id="harvestDate"
          name="harvestDate"
          type="date"
          defaultValue={todayIso()}
          required
          {...fieldInvalid("harvestDate", errors.harvestDate?.[0])}
        />
      </Field>
      <Button type="submit" disabled={pending}>
        {pending ? "Saving" : "Save harvest"}
      </Button>
    </form>
  );
}
