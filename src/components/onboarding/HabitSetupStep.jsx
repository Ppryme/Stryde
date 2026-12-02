import { Plus, Trash2 } from "lucide-react";
import Input from "@/components/ui/Input";
import { HABIT_CATEGORIES } from "@/lib/design-token";
import { HABIT_FREQUENCIES } from "@/scripts/onboa..Constants"

export default function HabitSetupStep({
  habitsList,
  onAdd,
  onRemove,
  onUpdate,
}) {
  return (
    <>
      <div>
        <h2 className="text-2xl font-bold text-bento-text">
          Set up your routine.
        </h2>
        <p className="text-sm text-bento-muted mt-1 leading-relaxed">
          Stryde works best when you start with 2-3 simple daily habits.
        </p>
      </div>

      {/* Habits list */}
      <div className="flex flex-col gap-4 max-h-[50vh] overflow-y-auto pr-1 scrollbar-thin">
        {habitsList.map((habit, idx) => (
          <div
            key={habit.id}
            className="p-4 rounded-2xl bg-bento-card border border-bento-border flex flex-col gap-3 relative transition-all"
          >
            {/* Header with trash */}
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold tracking-wider text-bento-muted">
                Habit #{idx + 1}
              </span>
              {habitsList.length > 1 && (
                <button
                  type="button"
                  onClick={() => onRemove(habit.id)}
                  className="p-1 rounded-lg text-bento-muted hover:text-stryde-danger hover:bg-bento-bg transition-colors"
                  aria-label="Delete habit"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Name */}
            <Input
              type="text"
              placeholder="e.g. Read 15 pages, Drink water, Gym..."
              value={habit.name}
              onChange={(e) => onUpdate(habit.id, "name", e.target.value)}
              className="py-2.5 px-3.5 text-sm"
            />

            {/* Category selector */}
            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] font-semibold text-bento-muted uppercase tracking-wider">
                Category
              </span>
              <div className="flex gap-1.5 overflow-x-auto pb-1.5 scrollbar-none">
                {Object.values(HABIT_CATEGORIES).map((cat) => {
                  const isSelected = habit.category === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => onUpdate(habit.id, "category", cat.id)}
                      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-[11px] font-medium whitespace-nowrap transition-all"
                      style={{
                        borderColor: isSelected
                          ? cat.color
                          : "var(--color-bento-border)",
                        backgroundColor: isSelected
                          ? `${cat.color}15`
                          : "transparent",
                        color: isSelected
                          ? "var(--color-bento-text)"
                          : "var(--color-bento-muted)",
                      }}
                    >
                      <div
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ background: cat.color }}
                      />
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Frequency selector */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-semibold text-bento-muted uppercase tracking-wider mr-2">
                Frequency
              </span>
              <div className="flex rounded-lg bg-bento-bg border border-bento-border p-0.5">
                {HABIT_FREQUENCIES.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => onUpdate(habit.id, "frequency", f)}
                    className={`px-3 py-1 rounded-md text-[11px] font-semibold capitalize transition-all ${
                      habit.frequency === f
                        ? "bg-stryde-primary text-white"
                        : "text-bento-muted hover:text-bento-text"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add habit */}
      <button
        type="button"
        onClick={onAdd}
        className="flex items-center justify-center gap-2 py-3 border border-dashed border-bento-border rounded-2xl text-xs font-semibold text-bento-muted hover:text-stryde-primary hover:border-stryde-primary transition-all bg-transparent w-full"
      >
        <Plus className="w-4 h-4" />
        Add another habit
      </button>
    </>
  );
}