import { Plus, Trash2 } from "lucide-react";
import Input from "@/components/ui/Input";

export default function GoalSetupStep({
  goalTitle,
  onGoalTitleChange,
  goalTargetDate,
  onGoalTargetDateChange,
  goalTasks,
  onAddTask,
  onRemoveTask,
  onUpdateTask,
}) {
  return (
    <>
      <div>
        <h2 className="text-2xl font-bold text-bento-text">
          Create your first goal{" "}
          <span className="text-sm font-normal text-bento-muted">
            (Optional)
          </span>
        </h2>
        <p className="text-sm text-bento-muted mt-1 leading-relaxed">
          Give yourself something to strive for. You can skip this and add goals
          later.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-bento-muted mb-2">
            Goal Title
          </label>
          <Input
            type="text"
            placeholder="e.g. Learn Spanish, Run a 10K"
            value={goalTitle}
            onChange={(e) => onGoalTitleChange(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-bento-muted mb-2">
            Target Date
          </label>
          <Input
            type="date"
            value={goalTargetDate}
            onChange={(e) => onGoalTargetDateChange(e.target.value)}
            className="w-full sm:w-auto"
          />
          <p className="text-[11px] text-bento-muted mt-1.5">
            Complete this goal before this date.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-bento-card border border-bento-border">
          <div className="flex items-center justify-between mb-2">
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-bento-text">
                Daily checklist tasks
              </span>
              <p className="text-[11px] text-bento-muted">
                Task items you must complete every day.
              </p>
            </div>
            <button
              type="button"
              onClick={onAddTask}
              className="p-1.5 rounded-lg bg-bento-bg border border-bento-border text-bento-muted hover:text-stryde-primary hover:border-stryde-primary transition-all"
              aria-label="Add goal task"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-col gap-2 mt-3 max-h-37.5 overflow-y-auto pr-1 scrollbar-thin">
            {goalTasks.map((task) => (
              <div key={task.id} className="flex items-center gap-2">
                <input
                  type="text"
                  value={task.name}
                  onChange={(e) => onUpdateTask(task.id, e.target.value)}
                  placeholder="e.g. Study 15 mins, Do 20 pushups..."
                  className="flex-1 px-3 py-2 text-sm rounded-xl bg-bento-bg border border-bento-border text-bento-text placeholder:text-bento-muted outline-none focus:border-stryde-primary transition-all"
                />
                {goalTasks.length > 1 && (
                  <button
                    type="button"
                    onClick={() => onRemoveTask(task.id)}
                    className="p-2 text-bento-muted hover:text-stryde-danger transition-colors"
                    aria-label="Delete task"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}