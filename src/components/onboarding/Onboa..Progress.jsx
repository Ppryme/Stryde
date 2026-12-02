import { STEP_INDICES } from "@/scripts/onboa..Constants";

export default function OnboardingProgress({ step }) {
  return (
    <div className="flex gap-2">
      {STEP_INDICES.map((i) => (
        <div
          key={i}
          className={`h-1.5 rounded-full transition-all duration-300 ${
            i <= step ? "bg-stryde-primary" : "bg-bento-border"
          } ${i === step ? "w-6" : "w-2"}`}
        />
      ))}
    </div>
  );
}