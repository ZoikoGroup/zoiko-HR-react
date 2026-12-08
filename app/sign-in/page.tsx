import { Suspense } from "react";
import type { Metadata } from "next";
import SignInFromUrl from "@/components/sign-in/SignInFromUrl";

export const metadata: Metadata = {
  title: "Sign in | Zoiko HR",
  description:
    "Sign in to Zoiko HR with your work email to continue to your organization's workspace.",
  alternates: { canonical: "https://zoikohr.com/sign-in" },
  robots: { index: false, follow: false },
};

export default function SignInPage() {
  return (
    <Suspense fallback={null}>
      <SignInFromUrl />
    </Suspense>
  );
}
