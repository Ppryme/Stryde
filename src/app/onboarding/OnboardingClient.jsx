"use client";

import OnboardingShell from "@/components/onboarding/Onboa..Shell";
import useOnboardingForm from "@/hooks/useOnboa.Form";
import useCompleteOnboarding from "@/hooks/useCompleteOnboarding";

export default function OnboardingClient() {
  const form = useOnboardingForm();
  const { completeOnboarding, loading } = useCompleteOnboarding(form);

  return (
    <OnboardingShell
      form={form}
      loading={loading}
      onFinish={completeOnboarding}
    />
  );
}