"use server";

import { isAPIError } from "better-auth/api";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { DEMO_USER } from "./demo";
import { readAuthFields, validateLogin, validateSignup, type FieldErrors } from "./validate";

export type AuthFormState = {
  error?: string;
  fieldErrors?: FieldErrors;
  values?: { name?: string; email?: string };
};

function errorMessage(err: unknown, fallback: string): string {
  return isAPIError(err) && err.message ? err.message : fallback;
}

export async function login(_prev: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const fields = readAuthFields(formData);
  const values = { email: fields.email };
  const fieldErrors = validateLogin(fields);
  if (Object.keys(fieldErrors).length) return { fieldErrors, values };

  try {
    await auth.api.signInEmail({
      body: { email: fields.email, password: fields.password },
      headers: await headers(),
    });
  } catch (err) {
    return { error: errorMessage(err, "Could not log in. Try again."), values };
  }
  redirect("/dashboard");
}

export async function signup(_prev: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const fields = readAuthFields(formData);
  const values = { name: fields.name, email: fields.email };
  const fieldErrors = validateSignup(fields);
  if (Object.keys(fieldErrors).length) return { fieldErrors, values };

  try {
    // Signs the new user in as well (autoSignIn is on by default).
    await auth.api.signUpEmail({
      body: { name: fields.name!, email: fields.email, password: fields.password },
      headers: await headers(),
    });
  } catch (err) {
    return { error: errorMessage(err, "Could not create the account. Try again."), values };
  }
  redirect("/dashboard");
}

export async function loginAsDemo(): Promise<AuthFormState> {
  try {
    await auth.api.signInEmail({
      body: { email: DEMO_USER.email, password: DEMO_USER.password },
      headers: await headers(),
    });
  } catch {
    return { error: "The demo account is missing. Run npm run db:seed." };
  }
  redirect("/dashboard");
}

export async function logout() {
  await auth.api.signOut({ headers: await headers() });
  redirect("/login");
}
