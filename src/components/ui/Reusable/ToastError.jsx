"use client";

import { useEffect } from "react";
import useAppStore from "@/stores/useAppStore";

export default function ToastError({ className = "" }) {
  const toasterError = useAppStore((state) => state.toastError);
  const clearToastError = useAppStore((state) => state.clearToastError);

  useEffect(() => {
    if (!toasterError) return;
    const timer = setTimeout(clearToastError, 4000);
    return () => clearTimeout(timer);
  }, [toasterError, clearToastError]);

  if (!toasterError) return null;

  return (
    <div className="fixed top-8 left-0 right-0 z-50 flex justify-center pointer-events-none">
      <p
        role="alert"
        className={`text-xs text-red-400 px-4 py-2 rounded-xl bg-bento-card border border-bento-border shadow-lg ${className}`}
      >
        {toasterError}
      </p>
    </div>
  );
}