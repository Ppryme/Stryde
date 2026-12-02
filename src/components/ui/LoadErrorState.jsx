import { AlertTriangle, RefreshCw } from "lucide-react";

export default function LoadErrorState({
  message = "Something went wrong while loading this data.",
  onRetry,
  className = "",
}) {
  return (
    <div
      role="alert"
      className={`w-full flex flex-col items-center gap-3 px-4 py-6 rounded-2xl border border-stryde-danger/40 bg-bento-card text-center ${className}`}
    >
      <AlertTriangle className="w-6 h-6 text-stryde-danger" />
      <p className="text-sm text-bento-text">{message}</p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border border-bento-border text-bento-text hover:bg-bento-border transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Try again
        </button>
      )}
    </div>
  );
}