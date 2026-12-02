"use client";

import { useState } from "react";

/** Copies the address to the clipboard and says so for a moment. */
export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard refused (old browser / insecure context): the address is
         still right there to select by hand */
    }
  };

  return (
    <button type="button" onClick={copy} className={`copy-btn ${copied ? "is-copied" : ""}`} aria-live="polite">
      {copied ? "Copied" : "Copy"}
    </button>
  );
}
