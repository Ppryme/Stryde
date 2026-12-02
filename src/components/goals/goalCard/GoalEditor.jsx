import { Pencil, Plus, Trash2, X } from "lucide-react";
import { TargetDatePicker } from "@/components/ui/Reusable/TargetDatePicker";
import { formatDateISO } from "@/lib/date";

export default function GoalEditor({ editor }) {
  const {
    cancelEditing,
    editTitle,
    setEditTitle,
    editTargetDate,
    setEditTargetDate,
    editTasks,
    addEditTask,
    removeEditTask,
    updateEditTaskName,
    editReminders,
    addEditReminder,
    removeEditReminder,
    updateEditReminder,
    editError,
    savingEdit,
    handleSaveEdit,
  } = editor;

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="p-5 rounded-2xl bg-bento-card border border-stryde-primary/50 shadow-lg flex flex-col gap-4 animate-fadeIn"
    >
      <div className="flex items-center justify-between border-b border-bento-border/50 pb-2">
        <h3 className="text-sm font-bold text-bento-text flex items-center gap-2">
          <Pencil className="w-4 h-4 text-stryde-primary" /> Edit Goal
        </h3>
        <button
          onClick={cancelEditing}
          className="p-1 rounded-lg text-bento-muted hover:bg-bento-border transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Title & Target Date */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="text-[11px] font-semibold text-bento-muted uppercase tracking-wider block mb-1">
            Goal Title
          </label>
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="w-full px-3 py-2 text-sm rounded-xl bg-bento-bg border border-bento-border text-bento-text outline-none focus:border-stryde-primary transition-all"
          />
        </div>

        <div>
          <label className="text-[11px] font-semibold text-bento-muted uppercase tracking-wider block mb-1">
            Target Date
          </label>
          <TargetDatePicker
            label="Target date"
            placeholder="Select a target date"
            value={editTargetDate}
            onChange={setEditTargetDate}
            min={formatDateISO()}
          />
        </div>
      </div>

      {/* Goal Tasks Editor */}
      <div className="p-3.5 rounded-xl bg-bento-bg border border-bento-border/60">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-bento-muted">
            Goal Tasks
          </span>
          <button
            type="button"
            onClick={addEditTask}
            className="p-1 rounded-md bg-bento-card border border-bento-border text-bento-muted hover:text-stryde-primary transition-all text-xs flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" /> Add Task
          </button>
        </div>
        <div className="flex flex-col gap-2">
          {editTasks.map((t) => (
            <div key={t.id} className="flex items-center gap-2">
              <input
                type="text"
                value={t.name}
                onChange={(e) => updateEditTaskName(t.id, e.target.value)}
                className="flex-1 px-3 py-1.5 text-xs rounded-lg bg-bento-card border border-bento-border text-bento-text outline-none focus:border-stryde-primary"
              />
              <button
                type="button"
                onClick={() => removeEditTask(t.id)}
                className="p-1.5 text-bento-muted hover:text-stryde-danger transition-colors"
                aria-label="Delete task"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Goal Reminders Editor */}
      <div className="p-3.5 rounded-xl bg-bento-bg border border-bento-border/60">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-bento-muted">
            Reminder Times
          </span>
          <button
            type="button"
            onClick={addEditReminder}
            className="p-1 rounded-md bg-bento-card border border-bento-border text-bento-muted hover:text-stryde-primary transition-all text-xs flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" /> Add Time
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {editReminders.map((time, idx) => (
            <div
              key={idx}
              className="flex items-center gap-1.5 bg-bento-card border border-bento-border rounded-lg px-2 py-1"
            >
              <input
                type="time"
                value={time}
                onChange={(e) => updateEditReminder(idx, e.target.value)}
                className="bg-transparent text-xs text-bento-text outline-none w-full"
              />
              <button
                type="button"
                onClick={() => removeEditReminder(idx)}
                className="p-1 text-bento-muted hover:text-stryde-danger transition-colors"
                aria-label="Delete reminder"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          ))}
          {editReminders.length === 0 && (
            <span className="text-xs text-bento-muted col-span-full py-1">
              No reminders configured.
            </span>
          )}
        </div>
      </div>

      {editError && (
        <p className="text-xs text-stryde-danger font-medium">{editError}</p>
      )}

      <div className="flex justify-end gap-2 pt-2 border-t border-bento-border/50">
        <button
          type="button"
          onClick={cancelEditing}
          className="px-4 py-2 rounded-xl text-xs font-medium border border-bento-border text-bento-muted hover:bg-bento-border transition-colors"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleSaveEdit}
          disabled={savingEdit}
          className="px-4 py-2 rounded-xl text-xs font-semibold bg-stryde-primary text-white hover:bg-stryde-primary-dark transition-colors disabled:opacity-50"
        >
          {savingEdit ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </div>
  );
}