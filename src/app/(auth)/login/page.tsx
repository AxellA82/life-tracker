import type { Metadata } from "next";
import { AuthForm } from "@/features/auth/AuthForm";

export const metadata: Metadata = { title: "Log in · Life Tracker" };

export default function LoginPage() {
  return (
    <>
      <h1 className="mb-6 text-lg font-semibold text-slate-900">Log in</h1>
      <AuthForm mode="login" />
    </>
  );
}
