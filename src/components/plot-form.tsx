"use client";

import { useActionState } from "react";
import { createPlotAction, updatePlotAction } from "@/actions/plots";
import { Field, fieldInvalid } from "@/components/form-field";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import type { Plot } from "@/db/schema";
import { plotStatusLabels } from "@/lib/validations";

export function PlotForm({
  plot,
  unitLocked,
}: {
  plot?: Plot;
  unitLocked?: boolean;
}) {
  const action = plot
    ? updatePlotAction.bind(null, plot.id)
    : createPlotAction;
  const [state, formAction, pending] = useActionState(action, undefined);
  const errors = state?.fieldErrors ?? {};

  return (
    <form action={formAction} className="flex max-w-lg flex-col gap-4">
      {state?.error ? <Alert variant="destructive">{state.error}</Alert> : null}
      <Field id="plotName" label="Plot name" error={errors.plotName?.[0]}>
        <Input
          id="plotName"
          name="plotName"
          defaultValue={plot?.plotName}
          required
          {...fieldInvalid("plotName", errors.plotName?.[0])}
        />
      </Field>
      <Field id="cropType" label="Crop type" error={errors.cropType?.[0]}>
        <Input
          id="cropType"
          name="cropType"
          defaultValue={plot?.cropType}
          required
          {...fieldInvalid("cropType", errors.cropType?.[0])}
        />
      </Field>
      <Field id="acreage" label="Acreage" error={errors.acreage?.[0]}>
        <Input
          id="acreage"
          name="acreage"
          type="number"
          inputMode="decimal"
          step="0.01"
          min="0.01"
          defaultValue={plot?.acreage}
          required
          {...fieldInvalid("acreage", errors.acreage?.[0])}
        />
      </Field>
      <Field
        id="plantingDate"
        label="Planting date"
        error={errors.plantingDate?.[0]}
      >
        <Input
          id="plantingDate"
          name="plantingDate"
          type="date"
          defaultValue={plot?.plantingDate}
          required
          {...fieldInvalid("plantingDate", errors.plantingDate?.[0])}
        />
      </Field>
      <Field
        id="unitOfMeasure"
        label="Unit"
        hint={
          unitLocked
            ? "Unit is locked because this plot already has harvests."
            : "Harvests on this plot must use this unit."
        }
        error={errors.unitOfMeasure?.[0]}
      >
        <NativeSelect
          id="unitOfMeasure"
          name="unitOfMeasure"
          defaultValue={plot?.unitOfMeasure ?? "bags"}
          disabled={unitLocked}
          {...fieldInvalid("unitOfMeasure", errors.unitOfMeasure?.[0])}
        >
          <option value="bags">bags</option>
          <option value="kg">kg</option>
        </NativeSelect>
        {unitLocked ? (
          <input type="hidden" name="unitOfMeasure" value={plot?.unitOfMeasure} />
        ) : null}
      </Field>
      {plot ? (
        <Field id="status" label="Status" error={errors.status?.[0]}>
          <NativeSelect
            id="status"
            name="status"
            defaultValue={plot.status}
            {...fieldInvalid("status", errors.status?.[0])}
          >
            {Object.entries(plotStatusLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </NativeSelect>
        </Field>
      ) : null}
      <Button type="submit" disabled={pending}>
        {pending ? "Saving" : plot ? "Save plot" : "Create plot"}
      </Button>
    </form>
  );
}
