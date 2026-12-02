"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabase } from "@/lib/supabase";
import { insertHabitsRemoteBatch } from "@/data/remote/habitRemoteData";
import { GoalRepository } from "@/repositories/goalRepository";
import { HABIT_CATEGORIES } from "@/lib/design-token";
import useAppStore from "@/stores/useAppStore";

/**
 * Owns the submission workflow. Pass it the object returned by useOnboardingForm.
 */
export default function useCompleteOnboarding(form) {
  const {
    habitsList,
    goalTitle,
    goalTargetDate,
    goalTasks,
    setError,
    validateHabits,
    validateGoal,
  } = form;

  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const showLoading = useAppStore((state) => state.showLoading);
  const hideLoading = useAppStore((state) => state.hideLoading);

  async function completeOnboarding() {
    // 1. Validate
    const habitError = validateHabits();
    if (habitError) {
      setError(habitError);
      return;
    }
    const goalError = validateGoal();
    if (goalError) {
      setError(goalError);
      return;
    }

    const validHabits = habitsList.filter((h) => h.name.trim() !== "");
    const todayStr = new Date().toISOString().split("T")[0];
    const hasGoal = goalTitle.trim() !== "";

    setLoading(true);
    showLoading("Completing onboarding...");
    setError("");

    try {
      // 2. Get authenticated user
      const supabase = getSupabase();
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        setError("No authenticated user found.");
        return;
      }

      // 3. Bulk insert habits
      const habitsToInsert = validHabits.map((h, idx) => ({
        user_id: user.id,
        name: h.name.trim(),
        frequency: h.frequency,
        category: h.category || "other",
        color_tag:
          HABIT_CATEGORIES[h.category?.toUpperCase()]?.color ?? "#888780",
        order_index: idx,
      }));

      try {
        await insertHabitsRemoteBatch(supabase, habitsToInsert);
      } catch (insertError) {
        setError("Failed to create habits. Please try again.");
        return;
      }

      // 4. Optional goal
      if (hasGoal) {
        const validTasks = goalTasks
          .filter((t) => t.name.trim() !== "")
          .map((t, idx) => ({
            id: t.id.startsWith("gt-0") ? `task-${Date.now()}-${idx}` : t.id,
            name: t.name.trim(),
          }));

        const goalPayload = JSON.stringify({
          tasks: validTasks,
          reminders: [],
          completion_history: {},
          created_at_date: todayStr,
          finished_date: null,
        });

        try {
          await GoalRepository.createGoal({
            user_id: user.id,
            title: goalTitle.trim(),
            description: goalPayload,
            target_date: goalTargetDate,
            progress_pct: 0,
            status: "active",
          });
        } catch (goalInsertError) {
          console.error("Failed to create optional goal:", goalInsertError);
          // Don't halt onboarding if only the optional goal fails
        }
      }

      // 5. Mark user as onboarded
      const { error: updateError } = await supabase.auth.updateUser({
        data: {
          onboarded: true,
          name: user.user_metadata?.name ?? user.user_metadata?.full_name,
        },
      });

      if (updateError) {
        setError(updateError.message);
        return;
      }

      // 6. Redirect
      router.push("/dashboard");
    } catch (err) {
      console.error("Onboarding submission failed:", err);
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
      hideLoading();
    }
  }

  return { completeOnboarding, loading };
}