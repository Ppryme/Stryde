import HabitFrequencySelector from "@/components/habits/HabitCard/HabitFrequencySelector";
import HabitReminderList from "@/components/habits/HabitCard/HabitReminderList";
import useAppStore from "@/stores/useAppStore";
import ErrorMessage from "@/components/ui/Reusable/ToastError";

export default function HabitEditor({ editor }) {

  const setToastError = useAppStore((state) => state.setToastError);

  const {
    editName,
    setEditName,
    editFrequency,
    setEditFrequency,
    editReminders,
    addReminder,
    updateReminder,
    removeReminder,
    saveEdit,
    cancelEditing,

  } = editor;

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="flex flex-col gap-3.5 p-4 rounded-2xl border bg-bento-card border-stryde-primary transition-all w-full animate-fadeIn"
    >
      <div>
        <label className="text-[10px] font-bold text-bento-muted uppercase tracking-wider block mb-1">
          Habit Name
        </label>
        <input
          type="text"
          value={editName}
          onChange={(e) => setEditName(e.target.value)}
          className="w-full bg-bento-bg text-bento-text text-sm px-3.5 py-2 rounded-xl border border-bento-border focus:outline-none focus:border-stryde-primary min-w-0"
        />
      </div>

      <div>
        <label className="text-[10px] font-bold text-bento-muted uppercase tracking-wider block mb-1">
          Frequency
        </label>
        <HabitFrequencySelector
          value={editFrequency}
          onChange={setEditFrequency}
        />
      </div>

      <HabitReminderList
        editable
        reminders={editReminders}
        onAdd={addReminder}
        onChange={updateReminder}
        onRemove={removeReminder}
      />

    
      

      <div className="flex items-center justify-end gap-1.5 pt-2 border-t border-bento-border/30 mt-1 shrink-0">
        <button
          type="button"
          onClick={saveEdit}
          disabled={!editName.trim()}
          className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-stryde-primary text-white hover:bg-stryde-primary-dark transition-colors disabled:opacity-50"
        >
          Save
        </button>
        <button
          type="button"
          onClick={cancelEditing}
          className="px-3.5 py-1.5 rounded-lg text-xs font-semibold border border-bento-border text-bento-muted hover:text-bento-text hover:bg-bento-border transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}