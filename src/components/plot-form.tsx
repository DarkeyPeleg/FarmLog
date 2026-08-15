"use client";

import { useActionState, useState } from "react";
import { createPlotAction, updatePlotAction } from "@/actions/plots";
import { Field, fieldInvalid } from "@/components/form-field";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import type { Plot } from "@/db/schema";
import { plotStatusLabels, units, unitLabels } from "@/lib/validations";

export function PlotForm({ plot }: { plot?: Plot }) {
  const action = plot
    ? updatePlotAction.bind(null, plot.id)
    : createPlotAction;
  const [state, formAction, pending] = useActionState(action, undefined);
  const errors = state?.fieldErrors ?? {};
  const [latitude, setLatitude] = useState(plot?.latitude ?? "");
  const [longitude, setLongitude] = useState(plot?.longitude ?? "");
  const [geoError, setGeoError] = useState<string | null>(null);

  function useMyLocation() {
    if (!navigator.geolocation) {
      setGeoError("This browser cannot read GPS.");
      return;
    }
    setGeoError(null);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLatitude(position.coords.latitude.toFixed(6));
        setLongitude(position.coords.longitude.toFixed(6));
      },
      () => {
        setGeoError("Could not read GPS. Enter coordinates by hand.");
      },
    );
  }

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
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field
          id="latitude"
          label="Latitude"
          error={errors.latitude?.[0]}
        >
          <Input
            id="latitude"
            name="latitude"
            type="number"
            inputMode="decimal"
            step="0.000001"
            min="-90"
            max="90"
            value={latitude}
            onChange={(event) => setLatitude(event.target.value)}
            required
            {...fieldInvalid("latitude", errors.latitude?.[0])}
          />
        </Field>
        <Field
          id="longitude"
          label="Longitude"
          error={errors.longitude?.[0]}
        >
          <Input
            id="longitude"
            name="longitude"
            type="number"
            inputMode="decimal"
            step="0.000001"
            min="-180"
            max="180"
            value={longitude}
            onChange={(event) => setLongitude(event.target.value)}
            required
            {...fieldInvalid("longitude", errors.longitude?.[0])}
          />
        </Field>
      </div>
      {geoError ? <Alert variant="destructive">{geoError}</Alert> : null}
      <Button type="button" variant="outline" onClick={useMyLocation}>
        Use my location
      </Button>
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
        label="Default harvest unit"
        hint="Used when you log a harvest. Each harvest can still pick bags, kilograms, or crates."
        error={errors.unitOfMeasure?.[0]}
      >
        <NativeSelect
          id="unitOfMeasure"
          name="unitOfMeasure"
          defaultValue={plot?.unitOfMeasure ?? "bags"}
          {...fieldInvalid("unitOfMeasure", errors.unitOfMeasure?.[0])}
        >
          {units.map((unit) => (
            <option key={unit} value={unit}>
              {unitLabels[unit]}
            </option>
          ))}
        </NativeSelect>
      </Field>
      {plot ? (
        <Field
          id="status"
          label="Status"
          hint="Inactive means this plot is not in use right now."
          error={errors.status?.[0]}
        >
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
