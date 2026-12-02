"use client";

import { useState, memo, useCallback } from "react";
import { getLocalDateString } from "@/lib/date";
import { CheckInRepository } from "@/repositories/checkInRepository";
import useHabitEditor, {
  getReminderList,
} from "@/hooks/useHabitEditor";
import HabitEditor from "@/components/habits/HabitCard/HabitEditor";
import HabitActions from "@/components/habits/HabitCard/HabitActions";
import HabitReminderList from "@/components/habits/HabitCard/HabitReminderList";
import CheckInToggle from "@/components/habits/HabitCard/CheckInToggle";

function CheckInCard({ habit, userId, isChecked, onToggle, isLocked }) {
  const [pressing, setPressing] = useState(false);
  const editor = useHabitEditor(habit);

  const handleTap = useCallback(async () => {
    if (isLocked) return;

    const newValue = !isChecked;
    const clientToday = getLocalDateString();

    setPressing(true);
    onToggle(habit.id, newValue);
    setTimeout(() => setPressing(false), 150);

    try {
      await CheckInRepository.upsertCheckIn({
        habitId: habit.id,
        userId,
        date: clientToday,
        completed: newValue,
      });
    } catch (err) {
      console.error("Failed to toggle check-in:", err);
    }
  }, [isChecked, isLocked, habit.id, userId, onToggle]);

  if (editor.isEditing) return <HabitEditor editor={editor} />;

  return (
    <div
      onClick={handleTap}
      data-checked={isChecked}
      data-pressing={pressing}
      className={`group w-full min-h-[72px] flex items-center gap-4 px-5 py-4 rounded-2xl border text-left transition-all bg-bento-card border-bento-border ${
        isLocked
          ? "cursor-default opacity-85"
          : "cursor-pointer hover:border-bento-border/80 data-pressing:scale-[0.97]"
      } ${isChecked ? "opacity-65" : ""}`}
    >
      <CheckInToggle
        size="lg"
        isChecked={isChecked}
        isLocked={isLocked}
        onToggle={handleTap}
      />

      <div className="flex-1 min-w-0">
        <p
          className={`text-sm font-semibold transition-colors truncate ${
            isChecked ? "text-bento-muted line-through" : "text-bento-text"
          }`}
        >
          {habit.name}
        </p>
        <div className="flex flex-col gap-0.5 mt-0.5">
          <p className="text-xs capitalize text-bento-muted">
            {habit.frequency} &middot; {habit.category}
          </p>
          <HabitReminderList reminders={getReminderList(habit)} />
        </div>
      </div>

      <HabitActions onEdit={editor.startEditing} onDelete={editor.deleteHabit} />

      {!isChecked && !isLocked && (
        <span className="text-xs shrink-0 text-bento-muted group-hover:hidden">
          Tap to complete
        </span>
      )}
    </div>
  );
}

export default memo(CheckInCard);