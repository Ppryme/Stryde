"use client";

import { useState } from "react";
import {
  DEFAULT_HABITS,
  STEP_HABITS,
} from "@/scripts/onboa..Constants";

export default function useOnboardingForm() {
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");

  const [habitsList, setHabitsList] = useState(DEFAULT_HABITS);

  const [goalTitle, setGoalTitle] = useState("");
  const [goalTargetDate, setGoalTargetDate] = useState("");
  const [goalTasks, setGoalTasks] = useState([{ id: "gt-0", name: "" }]);

  // ---------- Habits ----------
  function addHabitInput() {
    setError("");
    const newId = `h-${Date.now()}-${Math.random()}`;
    setHabitsList((prev) => [
      ...prev,
      { id: newId, name: "", category: "learning", frequency: "daily" },
    ]);
  }

  function removeHabitInput(id) {
    if (habitsList.length <= 1) {
      setError("Please keep at least one habit to get started.");
      return;
    }
    setHabitsList((prev) => prev.filter((h) => h.id !== id));
    setError("");
  }

  function updateHabitField(id, field, value) {
    setHabitsList((prev) =>
      prev.map((h) => (h.id === id ? { ...h, [field]: value } : h))
    );
    setError("");
  }

  // ---------- Goal tasks ----------
  function addGoalTask() {
    setError("");
    const newId = `gt-${Date.now()}-${Math.random()}`;
    setGoalTasks((prev) => [...prev, { id: newId, name: "" }]);
  }

  function removeGoalTask(id) {
    setGoalTasks((prev) => prev.filter((t) => t.id !== id));
    setError("");
  }

  function updateGoalTask(id, value) {
    setGoalTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, name: value } : t))
    );
    setError("");
  }

  // ---------- Validation ----------
  // Return an error message string, or "" when valid.
  function validateHabits() {
    const valid = habitsList.filter((h) => h.name.trim() !== "");
    return valid.length === 0
      ? "Please enter a name for at least one habit."
      : "";
  }

  function validateGoal() {
    if (goalTitle.trim() === "") return ""; // goal is optional
    const todayStr = new Date().toISOString().split("T")[0];
    if (!goalTargetDate) return "Target date is required for your first goal.";
    if (goalTargetDate <= todayStr) return "Target date must be in the future.";
    return "";
  }

  // ---------- Navigation ----------
  function goNext() {
    if (step === STEP_HABITS) {
      const habitError = validateHabits();
      if (habitError) {
        setError(habitError);
        return;
      }
    }
    setError("");
    setStep((prev) => prev + 1);
  }

  function goBack() {
    setError("");
    setStep((prev) => Math.max(0, prev - 1));
  }

  return {
    step,
    setStep,
    error,
    setError,

    habitsList,
    addHabitInput,
    removeHabitInput,
    updateHabitField,

    goalTitle,
    setGoalTitle,
    goalTargetDate,
    setGoalTargetDate,
    goalTasks,
    addGoalTask,
    removeGoalTask,
    updateGoalTask,

    validateHabits,
    validateGoal,
    goNext,
    goBack,
  };
}