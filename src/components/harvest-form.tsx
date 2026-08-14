"use client";

import { useActionState } from "react";
import { createHarvestAction } from "@/actions/harvests";
import { Field, fieldInvalid, MoneyInput } from "@/components/form-field";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import type { UnitOfMeasure } from "@/db/schema";
import { todayIso } from "@/lib/utils";
import { unitLabels, units } from "@/lib/validations";

export function HarvestForm({
  plotId,
  defaultUnit,
}: {
  plotId: string;
  defaultUnit: UnitOfMeasure;
}) {
  const [state, action, pending] = useActionState(
    createHarvestAction.bind(null, plotId),
    undefined,
  );
  const errors = state?.fieldErrors ?? {};

  return (
    <form action={action} className="flex max-w-lg flex-col gap-4">
      {state?.error ? <Alert variant="destructive">{state.error}</Alert> : null}
      <Field id="quantity" label="Total quantity" error={errors.quantity?.[0]}>
        <Input
          id="quantity"
          name="quantity"
          type="number"
          inputMode="decimal"
          step="0.01"
          min="0.01"
          required
          className="font-mono tabular-nums"
          {...fieldInvalid("quantity", errors.quantity?.[0])}
        />
      </Field>
      <Field
        id="unitOfMeasure"
        label="Unit of measure"
        error={errors.unitOfMeasure?.[0]}
      >
        <NativeSelect
          id="unitOfMeasure"
          name="unitOfMeasure"
          defaultValue={defaultUnit}
          {...fieldInvalid("unitOfMeasure", errors.unitOfMeasure?.[0])}
        >
          {units.map((unit) => (
            <option key={unit} value={unit}>
              {unitLabels[unit]}
            </option>
          ))}
        </NativeSelect>
      </Field>
      <Field
        id="marketPricePerUnit"
        label="Selling price per unit"
        error={errors.marketPricePerUnit?.[0]}
      >
        <MoneyInput
          id="marketPricePerUnit"
          name="marketPricePerUnit"
          required
          {...fieldInvalid("marketPricePerUnit", errors.marketPricePerUnit?.[0])}
        />
      </Field>
      <Field id="harvestDate" label="Harvest date" error={errors.harvestDate?.[0]}>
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
