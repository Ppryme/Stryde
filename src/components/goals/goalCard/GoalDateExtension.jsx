export default function GoalDateExtension({
  newTargetDate,
  onDateChange,
  onConfirm,
  onCancel,
  error,
}) {
  return (
    <div className="p-3 bg-bento-bg border border-bento-border rounded-xl flex flex-col gap-2">
      <label className="text-[10px] font-semibold text-bento-muted uppercase tracking-wider">
        New Target Date
      </label>
      <div className="flex gap-2">
        <input
          type="date"
          value={newTargetDate}
          onChange={(e) => onDateChange(e.target.value)}
          className="flex-1 px-3 py-1.5 text-xs rounded-lg bg-bento-card border border-bento-border text-bento-text focus:border-stryde-primary outline-none"
        />
        <button
          onClick={onConfirm}
          disabled={!newTargetDate}
          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-stryde-primary text-white hover:bg-stryde-primary-dark transition-colors disabled:opacity-50"
        >
          Confirm
        </button>
        <button
          onClick={onCancel}
          className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-bento-border text-bento-muted hover:bg-bento-border transition-colors"
        >
          Cancel
        </button>
      </div>
      {error && <p className="text-[10px] text-stryde-danger mt-1">{error}</p>}
    </div>
  );
}