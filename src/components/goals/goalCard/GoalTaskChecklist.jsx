import { CheckCircle2 } from "lucide-react";

export default function GoalTaskChecklist({
  tasks,
  todayCompletions,
  completedTodayCount,
  totalTasksCount,
  onToggle,
}) {
  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="mt-4 pt-3 border-t border-bento-border/40 flex flex-col gap-2.5 animate-fadeIn"
    >
      <div className="flex items-center justify-between text-[10px] uppercase tracking-wider font-semibold text-bento-muted">
        <span>Today&apos;s Checklist</span>
        <span>
          {completedTodayCount} / {totalTasksCount} tasks today
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {tasks.map((task) => {
          const checked = todayCompletions.includes(task.id);
          return (
            <div
              key={task.id}
              onClick={(e) => onToggle(task.id, e)}
              className="flex items-center gap-2.5 cursor-pointer py-1.5 hover:text-bento-text text-bento-muted transition-colors text-sm"
            >
              <span className="shrink-0 transition-all">
                {checked ? (
                  <CheckCircle2 className="w-5 h-5 text-stryde-success" />
                ) : (
                  <div className="w-5 h-5 rounded-full border border-bento-border bg-transparent" />
                )}
              </span>
              <span
                className={
                  checked ? "line-through text-bento-muted/60" : "text-bento-text"
                }
              >
                {task.name}
              </span>
            </div>
          );
        })}
        {tasks.length === 0 && (
          <p className="text-xs text-bento-muted italic py-1">
            No tasks defined for this goal.
          </p>
        )}
      </div>
    </div>
  );
}