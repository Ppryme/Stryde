import { ArrowRight, Calendar, RotateCcw, Archive } from "lucide-react";
import GoalDateExtension from "./GoalDateExtension";

export default function GoalRemediationActions({
  status,
  extension,
  onRestart,
  onArchive,
}) {
  if (status !== "almost-there" && status !== "missed") return null;

  const {
    extending,
    startExtending,
    cancelExtending,
    newTargetDate,
    onDateChange,
    onConfirm,
    error,
  } = extension;

  const datePicker = (
    <GoalDateExtension
      newTargetDate={newTargetDate}
      onDateChange={onDateChange}
      onConfirm={onConfirm}
      onCancel={cancelExtending}
      error={error}
    />
  );

  if (status === "almost-there") {
    return (
      <div
        onClick={(e) => e.stopPropagation()}
        className="mt-4 pt-3 border-t border-bento-border/40 flex flex-col gap-2"
      >
        <p className="text-xs text-bento-muted">
          You did great but ran out of time! Extend the target date to continue.
        </p>
        {!extending ? (
          <button
            onClick={startExtending}
            className="flex items-center justify-center gap-1.5 py-2 px-4 rounded-xl text-xs font-semibold bg-stryde-primary text-white hover:bg-stryde-primary-dark transition-all"
          >
            Extend Target Date
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        ) : (
          datePicker
        )}
      </div>
    );
  }

  // status === "missed"
  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="mt-4 pt-3 border-t border-bento-border/40 flex flex-col gap-2"
    >
      <p className="text-xs text-bento-muted">
        Goal missed target deadline. Choose an action below.
      </p>
      {!extending ? (
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={startExtending}
            className="flex flex-col items-center gap-1 py-2 rounded-xl border border-bento-border text-[10px] font-semibold text-bento-text hover:bg-bento-bg transition-all"
          >
            <Calendar className="w-4 h-4 text-stryde-primary" />
            Continue
          </button>
          <button
            onClick={onRestart}
            className="flex flex-col items-center gap-1 py-2 rounded-xl border border-bento-border text-[10px] font-semibold text-bento-text hover:bg-bento-bg transition-all animate-none"
          >
            <RotateCcw className="w-4 h-4 text-stryde-success" />
            Restart
          </button>
          <button
            onClick={onArchive}
            className="flex flex-col items-center gap-1 py-2 rounded-xl border border-bento-border text-[10px] font-semibold text-bento-text hover:bg-bento-bg transition-all"
          >
            <Archive className="w-4 h-4 text-bento-muted" />
            Archive
          </button>
        </div>
      ) : (
        datePicker
      )}
    </div>
  );
}