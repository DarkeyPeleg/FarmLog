"use client";

import { useActionState } from "react";
import { loginAction } from "@/actions/auth";
import { Field, fieldInvalid } from "@/components/form-field";
import { PasswordInput } from "@/components/password-input";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, undefined);
  const errors = state?.fieldErrors ?? {};

  return (
    <form action={action} className="flex flex-col gap-4">
      {state?.error ? <Alert variant="destructive">{state.error}</Alert> : null}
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
      <Field id="password" label="Password" error={errors.password?.[0]}>
        <PasswordInput
          id="password"
          name="password"
          autoComplete="current-password"
          required
          {...fieldInvalid("password", errors.password?.[0])}
        />
      </Field>
      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? "Signing in" : "Sign in"}
      </Button>
    </form>
  );
}
