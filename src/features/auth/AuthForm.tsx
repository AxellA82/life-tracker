"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { login, loginAsDemo, signup, type AuthFormState } from "./actions";

const initial: AuthFormState = {};

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const isSignup = mode === "signup";
  const [state, formAction, pending] = useActionState(isSignup ? signup : login, initial);
  const [demoState, demoAction, demoPending] = useActionState(loginAsDemo, initial);
  const error = state.error ?? demoState.error;
  const busy = pending || demoPending;

  return (
    <div className="space-y-6">
      <form action={formAction} className="space-y-4" noValidate>
        {isSignup && (
          <Input
            label="Name"
            name="name"
            autoComplete="name"
            defaultValue={state.values?.name}
            error={state.fieldErrors?.name}
            required
          />
        )}
        <Input
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={state.values?.email}
          error={state.fieldErrors?.email}
          required
        />
        <Input
          label="Password"
          name="password"
          type="password"
          autoComplete={isSignup ? "new-password" : "current-password"}
          error={state.fieldErrors?.password}
          required
        />
        {error && (
          <p role="alert" className="rounded-md bg-rose-50 px-3 py-2 text-sm text-rose-700">
            {error}
          </p>
        )}
        <Button type="submit" className="w-full" disabled={busy}>
          {pending ? "Please wait…" : isSignup ? "Create account" : "Log in"}
        </Button>
      </form>

      {!isSignup && (
        <form action={demoAction}>
          <Button type="submit" variant="secondary" className="w-full" disabled={busy}>
            {demoPending ? "Opening demo…" : "Try the demo"}
          </Button>
        </form>
      )}

      <p className="text-center text-sm text-slate-600">
        {isSignup ? "Already have an account? " : "No account yet? "}
        <Link
          href={isSignup ? "/login" : "/signup"}
          className="font-medium text-indigo-600 hover:text-indigo-500"
        >
          {isSignup ? "Log in" : "Sign up"}
        </Link>
      </p>
    </div>
  );
}
