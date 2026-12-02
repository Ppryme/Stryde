// Inline, page-level error.

export default function ErrorMessage({
  message,
  className = "",
}) {

  if (!message) return null;

  return (
    <div
      role="alert"
      className={`flex justify-center px-4 py-10 ${className}`}
    >
    <p className="text-sm text-red-400 px-4 py-3 rounded-xl bg-bento-card border border-bento-border text-center max-w-md">
        {message}
      </p>
    </div>
  );
}