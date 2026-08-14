"use client";

import { useActionState } from "react";
import { createActivityAction } from "@/actions/activities";
import { Field, fieldInvalid, MoneyInput } from "@/components/form-field";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { todayIso } from "@/lib/utils";
import { activityTypes, activityTypeLabels } from "@/lib/validations";

export function ActivityForm({ plotId }: { plotId: string }) {
  const [state, action, pending] = useActionState(
    createActivityAction.bind(null, plotId),
    undefined,
  );
  const errors = state?.fieldErrors ?? {};

  return (
    <form action={action} className="flex max-w-lg flex-col gap-4">
      {state?.error ? <Alert variant="destructive">{state.error}</Alert> : null}
      <Field
        id="activityType"
        label="Type"
        error={errors.activityType?.[0]}
      >
        <NativeSelect
          id="activityType"
          name="activityType"
          defaultValue="seed_planting"
          {...fieldInvalid("activityType", errors.activityType?.[0])}
        >
          {activityTypes.map((value) => (
            <option key={value} value={value}>
              {activityTypeLabels[value]}
            </option>
          ))}
        </NativeSelect>
      </Field>
      <Field
        id="description"
        label="Description"
        error={errors.description?.[0]}
      >
        <Textarea
          id="description"
          name="description"
          required
          {...fieldInvalid("description", errors.description?.[0])}
        />
      </Field>
      <Field id="costGhs" label="Cost" error={errors.costGhs?.[0]}>
        <MoneyInput
          id="costGhs"
          name="costGhs"
          required
          {...fieldInvalid("costGhs", errors.costGhs?.[0])}
        />
      </Field>
      <Field id="activityDate" label="Date" error={errors.activityDate?.[0]}>
        <Input
          id="activityDate"
          name="activityDate"
          type="date"
          defaultValue={todayIso()}
          required
          {...fieldInvalid("activityDate", errors.activityDate?.[0])}
        />
      </Field>
      <Button type="submit" disabled={pending}>
        {pending ? "Saving" : "Save activity"}
      </Button>
    </form>
  );
}
