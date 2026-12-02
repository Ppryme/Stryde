"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useGoal } from "@/hooks/useGoal";
import useAppStore from "@/stores/useAppStore";
import {
  parseGoal,
  getStreak,
  evaluateGoalStatus,
  calculateProgress,
  getDaysDifference,
} from "@/lib/goalUtils";
import { getLocalDateString } from "@/lib/date";
import {
  getStatusVariant,
  getStatusLabel,
  createTaskId,
} from "@/lib/goalFormatters";

export default function useGoalCard(goal) {
  const router = useRouter();
  const showLoading = useAppStore((state) => state.showLoading);
  const hideLoading = useAppStore((state) => state.hideLoading);
  const { updateGoal, deleteGoal } = useGoal();

  // Local goal state for instant optimistic updates
  const [localGoal, setLocalGoal] = useState(goal);
  const [prevGoalProp, setPrevGoalProp] = useState(goal);
  if (goal !== prevGoalProp) {
    setPrevGoalProp(goal);
    setLocalGoal(goal);
  }

  const [expanded, setExpanded] = useState(false);

  // Extension state
  const [extending, setExtending] = useState(false);
  const [newTargetDate, setNewTargetDate] = useState("");
  const [extensionError, setExtensionError] = useState("");

  // Edit state
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editTargetDate, setEditTargetDate] = useState("");
  const [editTasks, setEditTasks] = useState([]);
  const [editReminders, setEditReminders] = useState([]);
  const setToastError = useAppStore((state) => state.setToastError);
  const [savingEdit, setSavingEdit] = useState(false);
  const [editError, setEditError] = useState("");

  const todayStr = getLocalDateString();

  // ---------- Derived data ----------
  const parsedGoal = useMemo(() => parseGoal(localGoal), [localGoal]);
  const { tasks, reminders, completionHistory, createdAtDate } = parsedGoal;

  // Optimistic overlay: null means "use server data"
  const [optimisticState, setOptimisticState] = useState({
    history: null,
    forDescription: localGoal.description,
  });

  if (
    optimisticState.forDescription !== localGoal.description &&
    optimisticState.history !== null
  ) {
    setOptimisticState({ history: null, forDescription: localGoal.description });
  }

  const optimisticHistory =
    optimisticState.forDescription === localGoal.description
      ? optimisticState.history
      : null;

  const localHistory = optimisticHistory ?? completionHistory;

  const todayCompletions = useMemo(
    () => localHistory[todayStr] ?? [],
    [localHistory, todayStr]
  );
  const completedTodayCount = todayCompletions.length;
  const totalTasksCount = tasks.length;

  const totalDays = Math.max(
    1,
    getDaysDifference(createdAtDate, localGoal.target_date) + 1
  );
  const completedDaysCount = Object.keys(localHistory).filter(
    (d) => (localHistory[d] ?? []).length === totalTasksCount && totalTasksCount > 0
  ).length;

  const daysRemaining = Math.max(
    0,
    getDaysDifference(todayStr, localGoal.target_date)
  );
  const streak = getStreak(localHistory, totalTasksCount, createdAtDate);

  const variant = getStatusVariant(localGoal.status);
  const label = getStatusLabel(localGoal.status);

  // ---------- Auto-evaluate status ----------
  useEffect(() => {
    async function autoEvaluate() {
      if (localGoal.status === "archived") return;
      const evaluated = evaluateGoalStatus(localGoal);
      if (evaluated !== localGoal.status) {
        setLocalGoal((prev) => ({ ...prev, status: evaluated }));
        await updateGoal(localGoal.id, { status: evaluated });
      }
    }
    autoEvaluate();
  }, [localGoal, updateGoal]);

  // ---------- Expand / collapse ----------
  const toggleExpanded = useCallback(() => {
    if (localGoal.status === "active") setExpanded((prev) => !prev);
  }, [localGoal.status]);

  // ---------- Task toggle ----------
  const toggleTask = useCallback(
    async (taskId, e) => {
      if (e) e.stopPropagation();

      const newDayCompletions = todayCompletions.includes(taskId)
        ? todayCompletions.filter((id) => id !== taskId)
        : [...todayCompletions, taskId];

      const newHistory = { ...localHistory, [todayStr]: newDayCompletions };

      const newDescription = JSON.stringify({
        tasks,
        reminders,
        completion_history: newHistory,
        created_at_date: createdAtDate,
        finished_date: null,
      });

      const tempGoal = { ...localGoal, description: newDescription };
      const newProgress = calculateProgress(tempGoal);
      const newStatus = evaluateGoalStatus({
        ...tempGoal,
        progress_pct: newProgress,
      });

      setOptimisticState({
        history: newHistory,
        forDescription: localGoal.description,
      });
      setLocalGoal((prev) => ({
        ...prev,
        description: newDescription,
        progress_pct: newProgress,
        status: newStatus,
      }));

      try {
        await updateGoal(localGoal.id, {
          description: newDescription,
          progress_pct: newProgress,
          status: newStatus,
        });
      } catch (err) {
        console.error("Failed to toggle goal task:", err);
        setToastError("Failed to toggle goal task. Please try again.");
        setOptimisticState({
          history: null,
          forDescription: localGoal.description,
        });
      }
    },
    [
      todayCompletions,
      localHistory,
      todayStr,
      tasks,
      reminders,
      createdAtDate,
      localGoal,
      updateGoal,
      setToastError
    ]
  );

  // ---------- Delete ----------
  const handleDelete = useCallback(
    async (e) => {
      if (e) e.stopPropagation();
      if (
        !confirm("Are you sure you want to delete this goal? This cannot be undone.")
      )
        return;

      showLoading("Deleting goal...");
      try {
        const success = await deleteGoal(localGoal.id);
        if (!success) {
          alert("Failed to delete goal. Try again.");
        } else {
          router.refresh();
        }
      } catch (err) {
        console.error("Failed to delete goal:", err);
      } finally {
        hideLoading();
      }
    },
    [localGoal.id, router, showLoading, hideLoading, deleteGoal]
  );

  // ---------- Edit mode ----------
  const startEditing = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      const parsed = parseGoal(localGoal);
      setEditTitle(localGoal.title);
      setEditTargetDate(localGoal.target_date);
      setEditTasks(parsed.tasks.map((t) => ({ ...t })));
      setEditReminders([...parsed.reminders]);
      setEditError("");
      setIsEditing(true);
    },
    [localGoal, setEditError]
  );

  const cancelEditing = useCallback(() => setIsEditing(false), []);

  const addEditTask = () => {
    setEditTasks((prev) => [...prev, { id: createTaskId(), name: "" }]);
  };

  const removeEditTask = (id) => {
    if (editTasks.length === 1) {
      setEditError("A goal must have at least one task.");
      return;
    }
    setEditTasks((prev) => prev.filter((t) => t.id !== id));
    setEditError("");
  };

  const updateEditTaskName = (id, val) => {
    setEditTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, name: val } : t))
    );
    setEditError("");
  };

  const addEditReminder = () => {
    setEditReminders((prev) => [...prev, "08:00"]);
  };

  const removeEditReminder = (idx) => {
    setEditReminders((prev) => prev.filter((_, i) => i !== idx));
  };

  const updateEditReminder = (idx, val) => {
    setEditReminders((prev) => prev.map((r, i) => (i === idx ? val : r)));
  };

  const handleSaveEdit = async (e) => {
    if (e) e.stopPropagation();

    if (!editTitle.trim()) {
      setEditError("Please enter a goal title.");
      return;
    }

    const validTasks = editTasks.filter((t) => t.name.trim() !== "");
    if (validTasks.length === 0) {
      setEditError("Add at least one goal task.");
      return;
    }

    if (!editTargetDate) {
      setEditError("Target date is required.");
      return;
    }

    setSavingEdit(true);
    setEditError("");

    try {
      const finalTasks = validTasks.map((t, idx) => ({
        id: t.id ? t.id : `task-${Date.now()}-${idx}`,
        name: t.name.trim(),
      }));

      const newDescription = JSON.stringify({
        tasks: finalTasks,
        reminders: editReminders.filter((r) => r.trim() !== ""),
        completion_history: localHistory,
        created_at_date: createdAtDate,
        finished_date: null,
      });

      const tempGoal = {
        ...localGoal,
        title: editTitle.trim(),
        target_date: editTargetDate,
        description: newDescription,
      };

      const newProgress = calculateProgress(tempGoal);
      const newStatus = evaluateGoalStatus({
        ...tempGoal,
        progress_pct: newProgress,
      });

      await updateGoal(localGoal.id, {
        title: editTitle.trim(),
        target_date: editTargetDate,
        description: newDescription,
        progress_pct: newProgress,
        status: newStatus,
      });

      setLocalGoal((prev) => ({
        ...prev,
        title: editTitle.trim(),
        target_date: editTargetDate,
        description: newDescription,
        progress_pct: newProgress,
        status: newStatus,
      }));

      setIsEditing(false);
    } catch (err) {
      console.error("Failed to save goal edits:", err);
      setEditError("Failed to save updates. Please try again.");
    } finally {
      setSavingEdit(false);
    }
  };

  // ---------- Deadline extension ----------
  const startExtending = useCallback(() => setExtending(true), []);

  const cancelExtending = useCallback(() => {
    setExtending(false);
    setExtensionError("");
  }, []);

  const handleNewTargetDateChange = useCallback((value) => {
    setNewTargetDate(value);
    setExtensionError("");
  }, []);

  const handleSaveExtension = useCallback(async () => {
    if (!newTargetDate) return;
    if (newTargetDate <= todayStr) {
      setExtensionError("New target date must be in the future.");
      return;
    }

    showLoading("Updating goal deadline...");
    setExtensionError("");

    try {
      const tempGoal = {
        ...localGoal,
        target_date: newTargetDate,
        status: "active",
      };
      const newProgress = calculateProgress(tempGoal);

      const success = await updateGoal(localGoal.id, {
        target_date: newTargetDate,
        progress_pct: newProgress,
        status: "active",
      });

      if (!success) {
        setExtensionError("Failed to extend deadline.");
      } else {
        setLocalGoal((prev) => ({
          ...prev,
          target_date: newTargetDate,
          progress_pct: newProgress,
          status: "active",
        }));
        setExtending(false);
      }
    } catch (err) {
      console.error("Error extending target date:", err);
      setExtensionError("An unexpected error occurred.");
    } finally {
      hideLoading();
    }
  }, [newTargetDate, todayStr, localGoal, updateGoal, showLoading, hideLoading]);

  // ---------- Restart / Archive ----------
  const handleRestart = useCallback(async () => {
    if (!confirm("Restart this goal? All task completion history will be reset."))
      return;

    showLoading("Restarting goal...");
    const { tasks: currentTasks, reminders: currentReminders } =
      parseGoal(localGoal);

    const newDescription = JSON.stringify({
      tasks: currentTasks,
      reminders: currentReminders,
      completion_history: {},
      created_at_date: todayStr,
      finished_date: null,
    });

    try {
      await updateGoal(localGoal.id, {
        description: newDescription,
        progress_pct: 0,
        status: "active",
      });

      setLocalGoal((prev) => ({
        ...prev,
        description: newDescription,
        progress_pct: 0,
        status: "active",
      }));
      setOptimisticState({ history: {}, forDescription: newDescription });
    } catch (err) {
      console.error("Failed to restart goal:", err);
      setToastError("Failed to restart goal");
    } finally {
      hideLoading();
    }
  }, [localGoal, todayStr, updateGoal, showLoading, hideLoading, setToastError]);

  const handleArchive = useCallback(async () => {
    if (!confirm("Archive this goal? It will be moved to history.")) return;

    try {
      await updateGoal(localGoal.id, { status: "archived" });
      setLocalGoal((prev) => ({ ...prev, status: "archived" }));
    } catch (err) {
      console.error("Failed to archive goal:", err);
    } finally {
      hideLoading();
    }
  }, [localGoal.id, updateGoal, hideLoading]);

  return {
    goal: localGoal,
    variant,
    label,

    // derived data
    tasks,
    reminders,
    todayCompletions,
    completedTodayCount,
    totalTasksCount,
    totalDays,
    completedDaysCount,
    daysRemaining,
    streak,

    // card actions
    expanded,
    toggleExpanded,
    toggleTask,
    handleDelete,
    handleRestart,
    handleArchive,

    // grouped: editor
    editor: {
      isEditing,
      startEditing,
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
    },

    // grouped: deadline extension
    extension: {
      extending,
      startExtending,
      cancelExtending,
      newTargetDate,
      onDateChange: handleNewTargetDateChange,
      onConfirm: handleSaveExtension,
      error: extensionError,
    },
  };
}