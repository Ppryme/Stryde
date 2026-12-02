import { ChevronRight } from "lucide-react";
import Button from "@/components/ui/button";
import FormError from "@/components/ui/FormError";
import { STEP_GOAL } from "@/scripts/onboa..Constants";

export default function OnboardingNavigation({
  step,
  error,
  loading,
  goalTitle,
  onContinue,
  onFinish,
}) {
  const isFinalStep = step >= STEP_GOAL;

  return (
    <div className="mt-8 flex flex-col gap-3 w-full max-w-xl mx-auto">
      <FormError message={error} className="mt-0 text-center" />

      {!isFinalStep ? (
        <Button
          onClick={onContinue}
          className="w-full py-4 text-sm font-semibold flex items-center justify-center gap-1.5"
        >
          Continue
          <ChevronRight className="w-4 h-4" />
        </Button>
      ) : (
        <Button
          onClick={onFinish}
          disabled={loading}
          className="w-full py-4 text-sm font-semibold"
        >
          {loading
            ? "Starting..."
            : goalTitle.trim()
            ? "Create Goal & Start tracking \u2192"
            : "Start tracking \u2192"}
        </Button>
      )}
    </div>
  );
}