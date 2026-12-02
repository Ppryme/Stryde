"use client";

import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";
import { useRouter } from "next/navigation";

export default function RootError({ error, reset }) {
  const router = useRouter();
  useEffect(() => {
    console.error("[RootError boundary]", error);
  }, [error]);

      function handleRetry() {
    // reset() alone only re-renders on the client. refresh() re-runs the
    // server fetches, so both are needed for server component errors.
    startTransition(() => {
      router.refresh();
      reset();
    });
  }

  return (
    <div className="min-h-screen bg-bento-bg flex items-center justify-center px-6">
      <div className="text-center max-w-sm w-full">
        <div className="w-14 h-14 mb-6 mx-auto rounded-2xl bg-bento-card border border-bento-border flex items-center justify-center">
          <AlertTriangle className="w-8 h-8 text-stryde-danger" />
        </div>

        <h1 className="text-xl font-bold text-bento-text mb-2">
          Oops, something broke
        </h1>
        <p className="text-sm text-bento-muted mb-8">
          An error occurred. Please try again.
        </p>

        <button
          onClick={handleRetry}
          className="w-full py-3 rounded-xl bg-stryde-primary text-white text-sm font-semibold hover:bg-stryde-primary-dark transition-all"
        >
          Try again
        </button>
      </div>
    </div>
  );
}