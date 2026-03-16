"use client";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 text-center px-6">
      <h1 className="font-heading text-4xl font-bold uppercase tracking-tight">Something went wrong</h1>
      <p className="text-muted-foreground max-w-md">An unexpected error occurred. Please try again or contact us if the issue persists.</p>
      <button
        onClick={reset}
        className="px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-bold uppercase tracking-wider hover:bg-primary/90 transition-colors"
      >
        Try Again
      </button>
    </div>
  );
}
