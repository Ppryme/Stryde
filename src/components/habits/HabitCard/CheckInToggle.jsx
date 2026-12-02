import { CheckCircle2 } from "lucide-react";

const SIZES = {
  sm: "w-7 h-7",
  lg: "w-8 h-8",
};

export default function CheckInToggle({
  isChecked,
  isLocked,
  onToggle,
  size = "lg",
}) {
  const sizeClass = SIZES[size] ?? SIZES.lg;

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      disabled={isLocked}
      aria-label={isChecked ? "Mark incomplete" : "Mark complete"}
      aria-pressed={isChecked}
      className={`${sizeClass} shrink-0 flex items-center justify-center rounded-full transition-all`}
    >
      {isChecked ? (
        <CheckCircle2 className={`${sizeClass} text-green-500`} />
      ) : (
        <div
          className={`${sizeClass} rounded-full border border-bento-border bg-transparent`}
        />
      )}
    </button>
  );
}