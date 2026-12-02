import { Edit2, Trash2 } from "lucide-react";

export default function HabitActions({ onEdit, onDelete }) {
  return (
    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 max-md:opacity-75 transition-opacity duration-150 mr-1 shrink-0">
      <button
        type="button"
        onClick={onEdit}
        className="p-1.5 rounded-lg text-bento-muted hover:text-stryde-primary hover:bg-bento-border transition-colors"
        aria-label="Edit habit"
      >
        <Edit2 className="w-3.5 h-3.5" />
      </button>
      <button
        type="button"
        onClick={onDelete}
        className="p-1.5 rounded-lg text-bento-muted hover:text-stryde-danger hover:bg-bento-border transition-colors"
        aria-label="Delete habit"
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}