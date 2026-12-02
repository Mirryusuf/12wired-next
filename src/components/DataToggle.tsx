"use client";

import { useEffect, useState } from "react";
import { DEMO_STORAGE_KEY } from "@/data/demo";

/**
 * Footer switch between the real content and the demo copies (see demo.ts).
 * It only flips `demo-on` on <html> and remembers the choice; CSS does the
 * showing and hiding, so the switch is instant and needs no reload.
 */
export default function DataToggle({ real, demo }: { real: string; demo: string }) {
  const [on, setOn] = useState<boolean | null>(null);

  useEffect(() => {
    setOn(document.documentElement.classList.contains("demo-on"));
  }, []);

  const choose = (next: boolean) => {
    document.documentElement.classList.toggle("demo-on", next);
    try {
      localStorage.setItem(DEMO_STORAGE_KEY, next ? "demo" : "real");
    } catch {
      /* private mode: the choice just won't be remembered */
    }
    setOn(next);
  };

  return (
    <div className="data-toggle" role="group" aria-label="Preview content">
      <span className="label text-cream/40">Preview</span>
      <div className="data-toggle-track" data-on={on ? "demo" : "real"}>
        <span aria-hidden className="data-toggle-pill" />
        <button type="button" aria-pressed={on === false} onClick={() => choose(false)}>
          Real data
        </button>
        <button type="button" aria-pressed={on === true} onClick={() => choose(true)}>
          Demo data
        </button>
      </div>
      <span className="data-toggle-note">{on ? demo : real}</span>
    </div>
  );
}
