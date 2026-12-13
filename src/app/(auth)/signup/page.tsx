import type { Metadata } from "next";
import { AuthForm } from "@/features/auth/AuthForm";

export const metadata: Metadata = { title: "Sign up · Life Tracker" };

export default function SignupPage() {
  return (
    <>
      <h1 className="mb-6 text-lg font-semibold text-slate-900">Create an account</h1>
      <AuthForm mode="signup" />
    </>
  );
}
