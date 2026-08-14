"use client";

import { useActionState } from "react";
import { updateProfileAction } from "@/actions/profile";
import { Field, fieldInvalid } from "@/components/form-field";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ProfileForm({
  name,
  email,
  phone,
  location,
}: {
  name: string;
  email: string;
  phone: string | null;
  location: string | null;
}) {
  const [state, action, pending] = useActionState(
    updateProfileAction,
    undefined,
  );
  const errors = state?.fieldErrors ?? {};

  return (
    <form action={action} className="flex max-w-lg flex-col gap-4">
      {state?.error ? <Alert variant="destructive">{state.error}</Alert> : null}
      {state?.success ? <Alert>{state.success}</Alert> : null}
      <Field id="name" label="Name" error={errors.name?.[0]}>
        <Input
          id="name"
          name="name"
          defaultValue={name}
          autoComplete="name"
          required
          {...fieldInvalid("name", errors.name?.[0])}
        />
      </Field>
      <Field
        id="email"
        label="Email"
        hint="Email cannot be changed."
      >
        <Input
          id="email"
          type="email"
          value={email}
          readOnly
          autoComplete="email"
          className="bg-secondary"
        />
      </Field>
      <Field id="phone" label="Phone" hint="Optional" error={errors.phone?.[0]}>
        <Input
          id="phone"
          name="phone"
          type="tel"
          defaultValue={phone ?? ""}
          autoComplete="tel"
          {...fieldInvalid("phone", errors.phone?.[0])}
        />
      </Field>
      <Field
        id="location"
        label="Location"
        hint="Optional"
        error={errors.location?.[0]}
      >
        <Input
          id="location"
          name="location"
          defaultValue={location ?? ""}
          autoComplete="address-level2"
          {...fieldInvalid("location", errors.location?.[0])}
        />
      </Field>
      <Button type="submit" disabled={pending}>
        {pending ? "Saving" : "Save profile"}
      </Button>
    </form>
  );
}
