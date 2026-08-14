"use client";

import { useActionState } from "react";
import { registerAction } from "@/actions/auth";
import { Field, fieldInvalid } from "@/components/form-field";
import { PasswordInput } from "@/components/password-input";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function RegisterForm() {
  const [state, action, pending] = useActionState(registerAction, undefined);
  const errors = state?.fieldErrors ?? {};

  return (
    <form action={action} className="flex flex-col gap-4">
      {state?.error ? <Alert variant="destructive">{state.error}</Alert> : null}
      <Field id="name" label="Name" error={errors.name?.[0]}>
        <Input
          id="name"
          name="name"
          autoComplete="name"
          required
          {...fieldInvalid("name", errors.name?.[0])}
        />
      </Field>
      <Field id="email" label="Email" error={errors.email?.[0]}>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          required
          {...fieldInvalid("email", errors.email?.[0])}
        />
      </Field>
      <Field
        id="password"
        label="Password"
        hint="At least 8 characters."
        error={errors.password?.[0]}
      >
        <PasswordInput
          id="password"
          name="password"
          autoComplete="new-password"
          required
          minLength={8}
          {...fieldInvalid("password", errors.password?.[0])}
        />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="phone" label="Phone" hint="Optional" error={errors.phone?.[0]}>
          <Input id="phone" name="phone" type="tel" autoComplete="tel" />
        </Field>
        <Field
          id="location"
          label="Location"
          hint="Optional"
          error={errors.location?.[0]}
        >
          <Input id="location" name="location" autoComplete="address-level2" />
        </Field>
      </div>
      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? "Saving" : "Create account"}
      </Button>
    </form>
  );
}
