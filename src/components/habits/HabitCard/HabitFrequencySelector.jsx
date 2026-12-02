const FREQUENCIES = ["daily", "weekly"];

export default function HabitFrequencySelector({ value, onChange }) {
  return (
    <div className="flex gap-2">
      {FREQUENCIES.map((f) => (
        <button
          key={f}
          type="button"
          onClick={() => onChange(f)}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize border transition-all ${
            value === f
              ? "bg-stryde-primary text-white border-stryde-primary"
              : "bg-transparent border-bento-border text-bento-muted"
          }`}
        >
          {f}
        </button>
      ))}
    </div>
  );
}