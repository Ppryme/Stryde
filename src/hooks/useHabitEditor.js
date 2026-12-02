"use client";

import { useState, useCallback } from "react";
import useAppStore from "@/stores/useAppStore";
import { useHabit } from "@/hooks/useHabit";

export const MAX_REMINDERS = 4;

export function getReminderList(habit) {
  if (!habit) return [];
    return (habit.reminder_time ?? "")
    .split(",")
    .filter(Boolean);
}

export default function useHabitEditor(habit) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(() => habit.name);
  const [editFrequency, setEditFrequency] = useState(
    () => habit.frequency || "daily"
  );
  const [editReminders, setEditReminders] = useState(() =>
    getReminderList(habit)
  );

  const setHabits = useAppStore((state) => state.setHabits);
  const showUndo = useAppStore((state) => state.showUndo);
  const showLoading = useAppStore((state) => state.showLoading);
  const hideLoading = useAppStore((state) => state.hideLoading);
  const setToastError = useAppStore((state) => state.setToastError);

  const { updateHabit, archiveHabit, unarchiveHabit } = useHabit();

  // Refresh edit fields from the latest habit data
  const resetFields = useCallback(() => {
    setEditName(habit.name);
    setEditFrequency(habit.frequency || "daily");
    setEditReminders(getReminderList(habit));
  }, [habit]);

  const startEditing = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      resetFields();
      setIsEditing(true);
    },
    [resetFields]
  );

  const cancelEditing = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      resetFields();
      setIsEditing(false);
    },
    [resetFields]
  );

  // ---------- Reminders ----------
  const addReminder = useCallback(() => {
    setEditReminders((prev) =>
      prev.length < MAX_REMINDERS ? [...prev, "08:00"] : prev
    );
  }, []);

  const updateReminder = useCallback((idx, value) => {
    setEditReminders((prev) => prev.map((r, i) => (i === idx ? value : r)));
  }, []);

  const removeReminder = useCallback((idx) => {
    setEditReminders((prev) => prev.filter((_, i) => i !== idx));
  }, []);

 // ---------- Save ----------
const saveEdit = useCallback(
  async (e) => {
    if (e) e.stopPropagation();
    if (!editName.trim()) return;

    showLoading("Saving habit...");
    const updatedName = editName.trim();
    const remindersStr = editReminders
      .filter((r) => r.trim() !== "")
      .join(",");

    try {
      const ok = await updateHabit(habit.id, {
        name: updatedName,
        frequency: editFrequency,
        reminder_time: remindersStr,
      });

      if (!ok) throw new Error("Update failed");

      setHabits((prev) =>
        prev.map((h) =>
          h.id === habit.id
            ? {
                ...h,
                name: updatedName,
                frequency: editFrequency,
                reminder_time: remindersStr,  
                
              }
            : h
        )
      );

      setIsEditing(false);
    } catch (err) {
      console.error("Failed to save habit edit:", err);
      setToastError("Failed to save habit. Please try again.");
    } finally {
      hideLoading();
    }
  },
  [
    editName,
    editFrequency,
    editReminders,
    habit.id,
    setHabits,
    updateHabit,
    showLoading,
    hideLoading,
    setToastError,
  ]
);
  // ---------- Delete (archive with undo) ----------
  //
  // Instead of removing the habit from the store array, we mark it
  // as `archived: true` in-place. Every UI consumer already filters
  // `!h.archived`, so the habit disappears from lists immediately.
  //
  // This keeps the store aligned with what IndexedDB and Supabase
  // hold (archived = true) and simplifies undo — we just flip the
  // flag back to false rather than re-splicing.
  const deleteHabit = useCallback(
    async (e) => {
      if (e) e.stopPropagation();

      const habitId = habit.id;

      // Optimistically mark as archived in the store
      setHabits((prev) =>
        prev.map((h) =>
          h.id === habitId ? { ...h, archived: true } : h
        )
      );

      // Persist archive to IndexedDB + Supabase
      const archived = await archiveHabit(habitId);

      if (!archived) {
        // Roll back: unmark the archived flag
        setHabits((prev) =>
          prev.map((h) =>
            h.id === habitId ? { ...h, archived: false } : h
          )
        );
        setToastError("Failed to delete habit. Please try again.");
        return;
      }

      showUndo(
        `Deleted "${habit.name}"`,
        async () => {
          const restored = await unarchiveHabit(habitId);
          if (restored) {
            // Flip archived back to false in the store
            setHabits((prev) =>
              prev.map((h) =>
                h.id === habitId ? { ...h, archived: false } : h
              )
            );
          } else {
            setGlobalError("Failed to restore habit. Please try again.");
          }
        },
        () => {
          // Dismissed: already archived in DB, nothing more to do.
          // The habit remains in the store with archived: true and
          // is filtered out by all UI consumers.
        }
      );
    },
    [habit, setHabits, showUndo, archiveHabit, unarchiveHabit, setToastError]
  );

  return {
    isEditing,
    startEditing,
    cancelEditing,
    saveEdit,
    deleteHabit,

    editName,
    setEditName,
    editFrequency,
    setEditFrequency,

    editReminders,
    addReminder,
    updateReminder,
    removeReminder,
  };
}
