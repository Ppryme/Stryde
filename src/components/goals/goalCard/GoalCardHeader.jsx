import Badge from "@/components/ui/badge";
import {
  Calendar,
  Clock,
  ChevronDown,
  ChevronUp,
  Pencil,
  Trash2,
} from "lucide-react";
import { formatDaysRemaining, formatReminders } from "../../../lib/goalFormatters";

export default function GoalCardHeader({
  title,
  daysRemaining,
  reminders,
  variant,
  label,
  isActive,
  expanded,
  onEdit,
  onDelete,
}) {
  return (
    <div className="flex items-start justify-between gap-3 mb-2">
      <div className="min-w-0">
        <p className="text-sm font-bold text-bento-text truncate">{title}</p>
        <div className="flex flex-wrap items-center gap-3 mt-1 text-[11px] text-bento-muted">
          <span suppressHydrationWarning className="flex items-center gap-1">
            <Calendar className="w-3 h-3 text-bento-muted" />
            {formatDaysRemaining(daysRemaining)}
          </span>
          {reminders && reminders.length > 0 && (
            <span className="flex items-center gap-1 text-stryde-primary/90 font-medium">
              <Clock className="w-3 h-3 text-stryde-primary" />
              {formatReminders(reminders)}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <Badge variant={variant} className="capitalize">
          {label}
        </Badge>
        <button
          onClick={onEdit}
          className="p-1.5 rounded-lg text-bento-muted hover:text-stryde-primary hover:bg-bento-border transition-colors cursor-pointer"
          aria-label="Edit goal"
          title="Edit Goal"
        >
          <Pencil className="w-4 h-4" />
        </button>
        <button
          onClick={onDelete}
          className="p-1.5 rounded-lg text-bento-muted hover:text-stryde-danger hover:bg-bento-border transition-colors cursor-pointer"
          aria-label="Delete goal"
          title="Delete Goal"
        >
          <Trash2 className="w-4 h-4" />
        </button>
        {isActive && (
          <span className="text-bento-muted">
            {expanded ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </span>
        )}
      </div>
    </div>
  );
}