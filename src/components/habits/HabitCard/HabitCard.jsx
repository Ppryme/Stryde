"use client";

import { useState, memo, useCallback } from "react";
import { HABIT_CATEGORIES } from "@/lib/design-token";
import useAppStore from "@/stores/useAppStore";
import { getLocalDateString } from "@/lib/date";
import { CheckInRepository } from "@/repositories/checkInRepository";
import useHabitEditor, { getReminderList } from "@/hooks/useHabitEditor";
import HabitEditor from "@/components/habits/HabitCard/HabitEditor";
import HabitActions from "@/components/habits/HabitCard/HabitActions";
import HabitReminderList from "@/components/habits/HabitCard/HabitReminderList";
import CheckInToggle from "@/components/habits/HabitCard/CheckInToggle";
import ErrorMessage from "@/components/ui/Reusable/ToastError";

function HabitCard({ habit, userId, isChecked: initialChecked, isLocked, habitsError }) {
  const [pressing, setPressing] = useState(false);
  const editor = useHabitEditor(habit);

  const todayCheckIns = useAppStore((state) => state.todayCheckIns);
  const markCheckedIn = useAppStore((state) => state.markCheckedIn);

  const isChecked = todayCheckIns[habit.id] ?? initialChecked;
  const category = Object.values(HABIT_CATEGORIES).find(
    (c) => c.id === habit.category
  );
  const dotColor = category?.color ?? "#888780";
  const today = getLocalDateString();

  const handleToggle = useCallback(async () => {
    if (isLocked) return;

    const newValue = !isChecked;
    setPressing(true);
    markCheckedIn(habit.id, newValue);
    setTimeout(() => setPressing(false), 150);

    try {
      await CheckInRepository.upsertCheckIn({
        habitId: habit.id,
        userId,
        date: today,
        completed: newValue,
      });
    } catch (err) {
      console.error("Failed to toggle check-in:", err);
    }
  }, [isChecked, isLocked, habit.id, userId, today, markCheckedIn]);

  if (editor.isEditing) return <HabitEditor editor={editor} />;


  return (
    <div
      data-checked={isChecked}
      data-pressing={pressing}
      onClick={handleToggle}
      className={`group flex items-center gap-3 px-4 py-3 rounded-2xl border bg-bento-card border-bento-border transition-all w-full min-h-16.5 ${
        isLocked
          ? "cursor-default opacity-85"
          : "cursor-pointer hover:border-bento-border/80 data-pressing:scale-[0.98]"
      } ${isChecked ? "opacity-65" : ""}`}
    >
      <div
        className="w-2.5 h-2.5 rounded-full shrink-0"
        style={{ background: dotColor }}
      />

      <div className="flex-1 min-w-0">
        <p
          className={`text-sm font-semibold truncate text-bento-text transition-colors ${
            isChecked ? "line-through text-bento-muted" : ""
          }`}
        >
          {habit.name}
        </p>
        <div className="flex flex-col gap-0.5 mt-0.5">
          <p className="text-[11px] capitalize text-bento-muted">
            {habit.frequency} &middot; {habit.category}
          </p>
          <HabitReminderList
            reminders={getReminderList(habit)}
            iconClassName="text-green-500"
          />
        </div>
      </div>

      <HabitActions onEdit={editor.startEditing} onDelete={editor.deleteHabit} />

      <CheckInToggle
        size="sm"
        isChecked={isChecked}
        isLocked={isLocked}
        onToggle={handleToggle}
      />
    </div>
  );
}

export default memo(HabitCard);