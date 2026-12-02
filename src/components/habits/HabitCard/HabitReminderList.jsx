import { Bell } from "lucide-react";
import { MAX_REMINDERS } from "@/hooks/useHabitEditor";

export default function HabitReminderList({
  reminders,
  editable = false,
  onAdd,
  onChange,
  onRemove,
  iconClassName = "text-bento-muted",
}) {
  // Read-only display (shown on the card)
  if (!editable) {
    if (reminders.length === 0) return null;
    return (
      <div className="flex items-center gap-1 text-[10px] text-bento-muted flex-wrap">
        <Bell className={`w-3 h-3 shrink-0 ${iconClassName}`} />
        <span>{reminders.join(" · ")}</span>
      </div>
    );
  }

  // Editable (shown inside the editor)
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <label className="text-[10px] font-bold text-bento-muted uppercase tracking-wider">
          Reminder Times (Max {MAX_REMINDERS})
        </label>
        {reminders.length < MAX_REMINDERS && (
          <button
            type="button"
            onClick={onAdd}
            className="text-[10px] text-stryde-primary font-bold hover:underline"
          >
            + Add Time
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {reminders.map((time, idx) => (
          <div
            key={idx}
            className="flex items-center gap-1.5 bg-bento-bg border border-bento-border rounded-xl px-2 py-1"
          >
            <input
              type="time"
              value={time}
              onChange={(e) => onChange(idx, e.target.value)}
              className="bg-transparent text-xs text-bento-text outline-none p-0.5"
            />
            <button
              type="button"
              onClick={() => onRemove(idx)}
              className="text-bento-muted hover:text-stryde-danger text-xs font-bold px-1"
              aria-label="Remove reminder"
            >
              &times;
            </button>
          </div>
        ))}
        {reminders.length === 0 && (
          <p className="text-[11px] text-bento-muted italic">
            No reminders set.
          </p>
        )}
      </div>
    </div>
  );
}