"use client";

import { useEffect } from "react";
import useAppStore from "@/stores/useAppStore";
import HabitCard from "@/components/habits/HabitCard/HabitCard";
import EmptyState from "@/components/ui/EmptyState";
import { fetchActiveDailyHabitIds } from "@/data/remote/habitRemoteData";


export default function HabitsClient({ initialHabits, userId, initialCheckedIds }) {
  const habits = useAppStore((state) => state.habits);
  const setHabits = useAppStore((state) => state.setHabits);
   const hasSeededHabits = useAppStore((state) => state.hasSeededHabits);
  const todayCheckIns = useAppStore((state) => state.todayCheckIns);

  const { error: fetchError } = fetchActiveDailyHabitIds(supabase, userId);

  useEffect(() => {
    
    if (!hasSeededHabits && initialHabits) {
      setHabits(initialHabits);
    }
  }, [initialHabits, setHabits, hasSeededHabits]);

 // Use Zustand store if seeded, otherwise fallback to server props
  const currentHabits = hasSeededHabits ? habits : (initialHabits ?? []);
  const activeHabits = currentHabits.filter((h) => !h.archived);

  return (
    <>
      {activeHabits.length === 0 ? (
        <EmptyState
          icon="target"
          message="Nothing to track yet. Add your first habit and start your streak today."
          ctaLabel="+ Add a habit"
          ctaHref="/habits/new"
        />
      ) : (
        <div className="flex flex-col gap-2">
          {activeHabits.map((habit) => {
            const isChecked = todayCheckIns[habit.id] ?? initialCheckedIds.includes(habit.id);
            return (
              <>
              <HabitCard
                key={habit.id}
                habit={habit}
                userId={userId}
                isChecked={isChecked}
              />

             
              </>
            );
          })}
        </div>
      )}
    </>
  );
}
