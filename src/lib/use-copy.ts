"use client";

import { useRef, useState } from "react";

export type CopyState = "idle" | "done" | "error";

/** Copia un texto y dice durante unos segundos si se ha podido: falla sin permiso o en un navegador que no lo admite. */
export function useCopy() {
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef(0);

  const copy = async (text: string) => {
    let next: CopyState = "done";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      next = "error";
    }
    setState(next);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2500);
    return next === "done";
  };

  return { state, copy };
}
