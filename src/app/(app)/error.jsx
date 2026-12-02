"use client";

import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";
import { startTransition } from "react";
import { useRouter } from "next/navigation";

/**
 * App Router error boundary for the (app) route group.
 * Catches errors thrown during rendering in any child route.
 */

export default function AppError({ error, reset }) {
  const router = useRouter();
  useEffect(() => {
    console.error("[AppError boundary]", error);
  }, [error]);

    function handleRetry() {
    startTransition(() => {
      
      router.refresh();
      reset();
    });
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-bento-bg">
      <div className="w-14 h-14 mb-6 rounded-2xl bg-bento-card border border-bento-border flex items-center justify-center">
        <AlertTriangle className="w-8 h-8 text-stryde-danger" />
      </div>

      <h1 className="text-xl font-bold text-bento-text mb-2">Something went wrong</h1>
      <p className="text-sm text-bento-muted max-w-xs mb-8">
        An unexpected error occurred. Your data is safe — try again or reload the app.
      </p>

      <div className="flex flex-col gap-3 w-full max-w-xs">
        <button
          onClick={handleRetry}
          className="w-full py-3 rounded-xl bg-stryde-primary text-white text-sm font-semibold hover:bg-stryde-primary-dark active:scale-[0.98] transition-all"
        >
          Try again
        </button>
        <a
          href="/dashboard"
          className="w-full py-3 rounded-xl border border-bento-border text-bento-muted text-sm font-semibold text-center hover:bg-bento-card transition-all"
        >
          Go to Dashboard
        </a>
      </div>
    </div>
  );
}
