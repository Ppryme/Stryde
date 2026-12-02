export const STATUS_VARIANT = {
  active: "info",
  completed: "success",
  "almost-there": "warning",
  missed: "danger",
  archived: "info",
};

export const STATUS_LABEL = {
  active: "Active",
  completed: "Completed",
  "almost-there": "Almost There",
  missed: "Missed",
  archived: "Archived",
};

export function getStatusVariant(status) {
  return STATUS_VARIANT[status] ?? "info";
}

export function getStatusLabel(status) {
  return STATUS_LABEL[status] ?? status;
}

export function getProgressBarColor(status) {
  if (status === "missed") return "bg-stryde-danger";
  if (status === "completed") return "bg-stryde-success";
  return "bg-stryde-primary";
}

export function formatDaysRemaining(days) {
  return days > 0 ? `${days} days remaining` : "Deadline today";
}

export function formatStreak(streak) {
  return `${streak} ${streak === 1 ? "day" : "days"}`;
}

export function formatReminders(reminders = []) {
  return reminders.join(", ");
}

export function createTaskId() {
  return `task-${Date.now()}-${Math.random()}`;
}