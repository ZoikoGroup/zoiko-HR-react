"use client";

import { useSearchParams } from "next/navigation";
import { SignInFlow, type SignInStep } from "@/components/sign-in";

const STEPS: SignInStep[] = [
  "email",
  "password",
  "sso",
  "verify",
  "workspace",
  "no-workspace",
  "session-ended",
  "reset",
];

export default function SignInFromUrl() {
  const step = useSearchParams().get("step");
  const initialStep = STEPS.find((value) => value === step) ?? "email";
  return <SignInFlow initialStep={initialStep} />;
}
