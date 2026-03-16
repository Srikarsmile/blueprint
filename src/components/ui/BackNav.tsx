"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

interface BackNavProps {
  fallbackHref?: string;
  label?: string;
}

export function BackNav({ fallbackHref = "/", label = "Back" }: BackNavProps) {
  const router = useRouter();

  function handleClick() {
    const hasPriorPage =
      !!document.referrer &&
      new URL(document.referrer).origin === window.location.origin;
    if (hasPriorPage) {
      router.back();
    } else {
      router.push(fallbackHref);
    }
  }

  return (
    <button
      onClick={handleClick}
      className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm mb-8 group"
    >
      <ArrowLeft size={15} className="group-hover:-translate-x-0.5 transition-transform" />
      {label}
    </button>
  );
}
