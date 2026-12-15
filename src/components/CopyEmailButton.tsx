"use client";

import { useEffect, useState } from "react";
import { bio } from "@/content/bio";

type State = "idle" | "copied" | "failed";

/** Old-browser fallback for when the async Clipboard API is missing or blocked. */
function legacyCopy(text: string): boolean {
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.appendChild(field);
  field.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  field.remove();
  return ok;
}

/**
 * Copies the email address. A mailto link does nothing on a machine with no
 * mail app, which is common on recruiters' work laptops, so the address is
 * always visible and one click away from the clipboard.
 */
export default function CopyEmailButton({ className = "" }: { className?: string }) {
  const [state, setState] = useState<State>("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = window.setTimeout(() => setState("idle"), 2000);
    return () => window.clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(bio.email);
      setState("copied");
    } catch {
      setState(legacyCopy(bio.email) ? "copied" : "failed");
    }
  };

  const label =
    state === "copied" ? "Copied" : state === "failed" ? "Select the address to copy" : "Copy";

  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex min-h-11 items-center gap-1.5 rounded-[3px] px-2.5 text-[13px] font-medium text-graphite transition-colors hover:bg-ink/[0.06] hover:text-ink ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className="h-3.5 w-3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {state === "copied" ? (
          <path d="m3.5 8.5 3 3 6-7" />
        ) : (
          <>
            <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
            <path d="M10.5 3.5v-.5A1.5 1.5 0 0 0 9 1.5H4A1.5 1.5 0 0 0 2.5 3v5A1.5 1.5 0 0 0 4 9.5h.5" />
          </>
        )}
      </svg>
      <span aria-live="polite">
        {label}
        {state === "idle" && <span className="sr-only"> email address</span>}
      </span>
    </button>
  );
}
