import { Flame } from "lucide-react";
import { formatDisplayDate } from "@/lib/date";
import { getProgressBarColor, formatStreak } from "../../../lib/goalFormatters";

export default function GoalProgress({
  goal,
  completedDaysCount,
  totalDays,
  streak,
}) {
  const isActive = goal.status === "active";

  return (
    <>
      {/* Progress bar & percentage */}
      <div className="my-3">
        <div className="h-2 rounded-full overflow-hidden bg-bento-border">
          <div
            className={`h-full rounded-full transition-all duration-500 ${getProgressBarColor(
              goal.status
            )}`}
            style={{ width: `${goal.progress_pct ?? 0}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-[11px] text-bento-muted mt-1.5 font-medium">
          <span>{goal.progress_pct ?? 0}% complete</span>
          <span suppressHydrationWarning>
            {completedDaysCount} / {totalDays} days completed
          </span>
        </div>
      </div>

      {/* Streak (active goals) */}
      {isActive && (
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-bento-border/30 text-xs">
          <div className="flex items-center gap-1.5 text-bento-text">
            <Flame className="w-4 h-4 text-stryde-fire" />
            <div>
              <p className="text-[10px] text-bento-muted">Current Streak</p>
              <p suppressHydrationWarning className="font-bold">
                {formatStreak(streak)}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* History details (non-active goals) */}
      {!isActive && (
        <div className="mt-3 pt-3 border-t border-bento-border/30 grid grid-cols-2 gap-2 text-[11px] text-bento-muted">
          <span suppressHydrationWarning>
            Target Date: {formatDisplayDate(goal.target_date)}
          </span>
          {goal.created_at && (
            <span suppressHydrationWarning>
              Created: {formatDisplayDate(goal.created_at)}
            </span>
          )}
        </div>
      )}
    </>
  );
}