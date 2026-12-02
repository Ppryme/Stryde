"use client";

import { memo } from "react";
import useGoalCard from "@/hooks/useGoalCard";
import GoalCardHeader from "@/components/goals/goalCard/GoalCardHeader";
import GoalProgress from "@/components/goals/goalCard/GoalProgress";
import GoalTaskChecklist from "@/components/goals/goalCard/GoalTaskChecklist";
import GoalEditor from "@/components/goals/goalCard/GoalEditor";
import GoalRemediationActions from "@/components/goals/goalCard/GoalRemediationActions";
import ErrorMessage from "@/components/ui/Reusable/ErrorMessage";


function GoalCard({ goal, goalsError }) {
  const {
    goal: localGoal,
    variant,
    label,
    tasks,
    reminders,
    todayCompletions,
    completedTodayCount,
    totalTasksCount,
    totalDays,
    completedDaysCount,
    daysRemaining,
    streak,
    expanded,
    toggleExpanded,
    toggleTask,
    handleDelete,
    handleRestart,
    handleArchive,
    editor,
    extension,
  } = useGoalCard(goal);

  if (editor.isEditing) {
    return <GoalEditor editor={editor} />;
  }

  {goalsError && (
    <div className="flex justify-center">
      <ErrorMessage message="Failed to load goals data, please reload the page" />
    </div>
  )}

  const isActive = localGoal.status === "active";

  return (
    <div
      onClick={toggleExpanded}
      className={`p-4 rounded-2xl bg-bento-card border transition-all duration-200 select-none ${
        isActive ? "cursor-pointer hover:border-bento-border/80" : "border-bento-border/50"
      } border-bento-border`}
    >
      <GoalCardHeader
        title={localGoal.title}
        daysRemaining={daysRemaining}
        reminders={reminders}
        variant={variant}
        label={label}
        isActive={isActive}
        expanded={expanded}
        onEdit={editor.startEditing}
        onDelete={handleDelete}
      />

      <GoalProgress
        goal={localGoal}
        completedDaysCount={completedDaysCount}
        totalDays={totalDays}
        streak={streak}
      />

      {isActive && expanded && (
        <GoalTaskChecklist
          tasks={tasks}
          todayCompletions={todayCompletions}
          completedTodayCount={completedTodayCount}
          totalTasksCount={totalTasksCount}
          onToggle={toggleTask}
        />
      )}

      {/* Show more/less toggle text */}
      {isActive && (
        <div className="flex justify-center mt-2 pt-2 border-t border-bento-border/30">
          <span className="text-xs font-semibold text-stryde-primary flex items-center gap-1 hover:underline cursor-pointer">
            {expanded ? "Show less" : "Show more"}
          </span>
        </div>
      )}

      <GoalRemediationActions
        status={localGoal.status}
        extension={extension}
        onRestart={handleRestart}
        onArchive={handleArchive}
      />
    </div>
  );
}

export default memo(GoalCard);